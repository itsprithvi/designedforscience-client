import type { Entity, Tone } from '@dfs/engine';
import { animal, cellDivision, leaf } from '@dfs/kit-bio-2d';
import { circle, polygon, rect, segment, table, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Course map: curriculum/botany/README.md, module 13, medicines-from-plants.
 * Facts (NCERT Class 11 "Biomolecules", table of secondary metabolites;
 * Campbell; standard pharmacology histories):
 * - Primary metabolites (sugars, amino acids, fats, nucleotides) occur in
 *   all cells; secondary metabolites are not needed for basic growth and are
 *   often limited to some species. NCERT's table lists alkaloids (morphine,
 *   codeine), terpenoids, essential oils, toxins (abrin, ricin), drugs
 *   (vinblastine, curcumin), pigments, polymers (rubber, gums).
 * - Alkaloids contain nitrogen (caffeine, nicotine, morphine, quinine,
 *   vinblastine); terpenes are built from five-carbon (isoprene) units
 *   (menthol, artemisinin, taxol, rubber); phenolics carry an –OH on a
 *   benzene ring (tannins, flavonoids, curcumin, salicylic acid).
 * - Quinine: from cinchona bark (Andes); isolated in 1820 by Pelletier and
 *   Caventou; acts on the malaria parasite in the blood. Cinchona was grown in
 *   India from the 1860s (Nilgiris, Darjeeling hills).
 * - Willow bark contains salicin, which the body converts to salicylic acid;
 *   aspirin (acetylsalicylic acid) was made by Bayer in 1897.
 * - Madagascar periwinkle (Catharanthus roseus, sadabahar): in the 1950s,
 *   extracts tested for a folk use against diabetes lowered white blood cell
 *   counts in rats (Noble and Beer, Canada); led to vinblastine and
 *   vincristine, which bind tubulin and stop the mitotic spindle forming.
 *   Vincristine: childhood acute lymphoblastic leukaemia; vinblastine:
 *   Hodgkin lymphoma. Yield from leaves is very small.
 * - Reserpine from Indian snakeroot (Rauvolfia serpentina, sarpagandha);
 *   isolated in 1952; once used for high blood pressure, now rarely because
 *   of side effects such as depression.
 * - Artemisinin from sweet wormwood (Artemisia annua); Tu Youyou, guided by
 *   a 4th-century text by Ge Hong describing cold-water soaking, used a
 *   low-temperature extraction; Nobel Prize in Physiology or Medicine 2015.
 * - Taxol (paclitaxel) from the bark of the Pacific yew; isolated and its
 *   structure found by Monroe Wall and Mansukh Wani (1971); it stabilises
 *   microtubules, so the spindle cannot work. Now made largely from yew
 *   needles (semi-synthesis) or plant cell culture.
 * - Toxic plants: oleander (cardiac glycosides), dhatura (tropane alkaloids),
 *   castor seeds (ricin). No preparation details given.
 * - Patents on turmeric (revoked 1997) and a neem extract (European patent
 *   revoked 2000) are taught in biosafety-and-biopiracy.
 * Built from generic shapes: the plant cards, the pipeline; leaf, insect and
 * dividing cell come from the bio kit.
 */

type Entities = Record<string, Entity>;

function card(
	id: string,
	x: number,
	title: string,
	l1: string,
	l2: string,
	tone: Tone,
	q = false
): Entities {
	const out: Entities = {
		[`${id}B`]: rect(x, 70, 220, 300, { tone, fill: 0.08, width: 2 }),
		[`${id}T`]: text(x + 110, 100, title, { size: 17 }),
		[`${id}1`]: text(x + 110, 300, l1, { size: 15, bold: false }),
		[`${id}2`]: text(x + 110, 330, l2, { size: 16, tone })
	};
	if (q) out[`${id}Q`] = text(x + 110, 395, '?', { size: 28, tone: 'unknown' });
	return out;
}

function threePlants(q: boolean): Entities {
	return {
		...card('c', 35, 'cinchona bark', 'Andes, South America', '→ quinine', 'accent', q),
		...card('w', 290, 'willow', 'its bark; Europe, Asia', '→ salicin, then aspirin', 'given', q),
		...card('p', 545, 'sadabahar', 'Madagascar periwinkle', '→ vinblastine', 'error', q),
		// bark: two rough strips
		cBark: polygon([110, 140, 170, 140, 176, 260, 104, 260], {
			tone: 'accent',
			fill: 0.4,
			width: 2
		}),
		cBark2: segment(130, 150, 128, 250, { tone: 'accent', width: 1.5 }),
		wLeaf: polygon([400, 130, 414, 190, 400, 260, 386, 190], {
			tone: 'result',
			fill: 0.4,
			width: 2
		}),
		wLeaf2: polygon([440, 150, 450, 200, 440, 250, 430, 200], {
			tone: 'result',
			fill: 0.4,
			width: 2
		}),
		wLeaf3: polygon([360, 150, 370, 200, 360, 250, 350, 200], {
			tone: 'result',
			fill: 0.4,
			width: 2
		}),
		...flower5('pf', 655, 190)
	};
}

/** A five-petalled periwinkle flower. */
function flower5(id: string, x: number, y: number): Entities {
	const out: Entities = {};
	for (let i = 0; i < 5; i++) {
		const a = (i / 5) * Math.PI * 2 - Math.PI / 2;
		out[`${id}${i}`] = circle(
			Math.round(x + 30 * Math.cos(a)),
			Math.round(y + 30 * Math.sin(a)),
			24,
			{
				tone: 'error',
				filled: true
			}
		);
	}
	out[`${id}c`] = circle(x, y, 9, { tone: 'given', filled: true });
	return out;
}

function metabolites(): Entities {
	return {
		tab: table(
			60,
			60,
			[
				['', 'Primary metabolites', 'Secondary metabolites'],
				['examples', 'sugars, amino acids, fats', 'alkaloids, terpenes, phenolics'],
				['found in', 'every cell', 'some species, some tissues'],
				['needed for', 'growth, energy, building', 'not basic growth: defence, signals'],
				['single chemicals', 'glucose, glycine, lecithin', 'vinblastine, curcumin, ricin']
			],
			{ colW: [130, 270, 280], rowH: 56, size: 15 }
		),
		note: text(400, 370, 'Most medicines from plants are secondary metabolites.', {
			size: 17,
			tone: 'result'
		})
	};
}

function defence(stage: number): Entities {
	const out: Entities = {
		l: leaf(280, 225, 'simple', { s: 1.1 }),
		bug: animal(560, 200, 'insect', { s: 0.6, facing: 'left' }),
		bite: segment(500, 210, 340, 210, { tone: 'muted', width: 2, dashed: true, arrow: 'end' })
	};
	if (stage > 0) {
		out.back = segment(350, 260, 500, 260, { tone: 'error', width: 3, arrow: 'end' });
		out.backT = text(560, 300, 'bitter, poisonous, upsets its gut', { size: 15, tone: 'error' });
		out.chem = text(280, 410, 'leaf full of defence chemicals', { size: 15, tone: 'result' });
		out.extra = text(600, 100, 'also against fungi and bacteria', { size: 15, bold: false });
	}
	return out;
}

function families(): Entities {
	return {
		tab: table(
			40,
			60,
			[
				['Family', 'What marks it', 'Examples'],
				['alkaloids', 'contain nitrogen; often bitter', 'caffeine, nicotine, quinine, morphine'],
				['terpenes', 'built from 5-carbon units', 'menthol, artemisinin, taxol, rubber'],
				['phenolics', '–OH on a benzene ring', 'tannins, curcumin, salicylic acid']
			],
			{ colW: [130, 260, 330], rowH: 60, size: 15 }
		),
		note: text(400, 340, 'Caffeine and nicotine are insect poisons that people happen to enjoy.', {
			size: 15,
			bold: false
		})
	};
}

function timeline(): Entities {
	const yx = (y: number) => Math.round(80 + (y - 1600) * 1.6);
	return {
		axis: segment(60, 230, 760, 230, { tone: 'ink', width: 2.5 }),
		a: segment(yx(1630), 220, yx(1630), 240, { tone: 'accent', width: 2 }),
		aT: text(yx(1630) + 10, 190, '1600s: bark used against fevers', {
			size: 15,
			anchor: 'start',
			tone: 'accent'
		}),
		b: segment(yx(1820), 215, yx(1820), 290, { tone: 'given', width: 2 }),
		bT: text(yx(1820), 310, '1820: pure quinine isolated', { size: 15, tone: 'given' }),
		bT2: text(yx(1820), 333, 'Pelletier and Caventou', { size: 14, bold: false }),
		c: segment(yx(1860), 170, yx(1860), 240, { tone: 'result', width: 2 }),
		cT: text(yx(1860), 120, '1860s: cinchona grown in India', { size: 15, tone: 'result' }),
		cT2: text(yx(1860), 143, 'Nilgiris, Darjeeling hills', { size: 14, bold: false }),
		y1: text(yx(1600), 255, '1600', { size: 14, bold: false, tone: 'muted' }),
		y2: text(yx(1700), 255, '1700', { size: 14, bold: false, tone: 'muted' }),
		y3: text(yx(1800), 255, '1800', { size: 14, bold: false, tone: 'muted' }),
		y4: text(yx(1900), 255, '1900', { size: 14, bold: false, tone: 'muted' }),
		note: text(400, 400, 'Quinine kills the malaria parasite inside red blood cells.', { size: 16 })
	};
}

function spindle(): Entities {
	return {
		c: cellDivision(195, 225, 'metaphase', {
			highlight: 'spindle',
			labels: ['spindle', 'chromosomes']
		}),
		t1: text(655, 110, 'vinblastine, vincristine:', { size: 15, tone: 'error' }),
		t2: text(655, 135, 'stop the spindle forming', { size: 15, bold: false }),
		t3: text(655, 200, 'taxol:', { size: 15, tone: 'given' }),
		t4: text(655, 225, 'freezes the spindle fibres', { size: 15, bold: false }),
		t5: text(655, 300, 'either way, the cell', { size: 15, bold: false }),
		t6: text(655, 325, 'cannot finish mitosis', { size: 15, tone: 'result' })
	};
}

function drugs(): Entities {
	return {
		tab: table(
			30,
			60,
			[
				['Medicine', 'Plant', 'Used against'],
				['vincristine, vinblastine', 'sadabahar (periwinkle)', 'leukaemia, lymphoma'],
				['reserpine', 'sarpagandha (snakeroot)', 'high blood pressure (once)'],
				['artemisinin', 'sweet wormwood', 'malaria'],
				['taxol (paclitaxel)', 'Pacific yew bark', 'breast, ovarian cancer'],
				['quinine', 'cinchona bark', 'malaria']
			],
			{ colW: [220, 250, 270], rowH: 50, size: 15 }
		),
		note: text(400, 380, 'Tu Youyou: Nobel Prize in Physiology or Medicine, 2015', {
			size: 16,
			tone: 'result'
		})
	};
}

function pipeline(): Entities {
	const steps: [string, string][] = [
		['use', 'traditional use'],
		['ext', 'extract the plant'],
		['iso', 'isolate one pure chemical'],
		['lab', 'test on cells, animals'],
		['tri', 'trials in people'],
		['med', 'approved dose']
	];
	const out: Entities = {
		head: text(400, 40, 'From remedy to tested medicine', { size: 18 })
	};
	steps.forEach(([id, name], i) => {
		const col = i % 3;
		const row = Math.floor(i / 3);
		const x = 40 + col * 250;
		const y = 100 + row * 180;
		out[`${id}B`] = rect(x, y, 220, 70, {
			tone: i === 5 ? 'result' : i === 2 ? 'given' : 'muted',
			fill: 0.15,
			width: 2
		});
		out[`${id}T`] = text(x + 110, y + 35, name, { size: 16 });
		if (col < 2)
			out[`${id}A`] = segment(x + 222, y + 35, x + 248, y + 35, {
				tone: 'muted',
				width: 2,
				arrow: 'end'
			});
	});
	out.down = segment(650, 172, 650, 225, { tone: 'muted', width: 2 });
	out.down2 = segment(650, 225, 150, 225, { tone: 'muted', width: 2 });
	out.down3 = segment(150, 225, 150, 278, { tone: 'muted', width: 2, arrow: 'end' });
	out.note = text(400, 380, 'A pure chemical has a known dose; a leaf does not.', {
		size: 16,
		tone: 'given'
	});
	return out;
}

function poisons(): Entities {
	return {
		...card('o', 35, 'oleander', 'all parts', 'heart poisons', 'error'),
		...card('d', 290, 'dhatura', 'seeds, flowers', 'nerve poisons', 'error'),
		...card('r', 545, 'castor', 'seeds', 'ricin', 'error'),
		oF: circle(145, 190, 40, { tone: 'error', filled: false }),
		dF: polygon([400, 140, 430, 250, 370, 250], { tone: 'muted', fill: 0.2, width: 2 }),
		rS: polygon(oval(655, 190, 26, 40), { tone: 'accent', fill: 0.4, width: 2 }),
		warn: text(400, 410, 'Natural does not mean safe.', { size: 18, tone: 'error' })
	};
}

function oval(cx: number, cy: number, rx: number, ry: number): number[] {
	const pts: number[] = [];
	for (let k = 0; k < 10; k++) {
		const a = (k / 10) * Math.PI * 2;
		pts.push(Math.round(cx + rx * Math.cos(a)), Math.round(cy + ry * Math.sin(a)));
	}
	return pts;
}

const lesson: LessonInput = {
	id: 'medicines-from-plants',
	title: 'From cinchona to sadabahar: medicines from plants',
	summary:
		'Quinine came from a tree bark, aspirin’s ancestor from willow, and two cancer drugs from a flower that grows in Indian gardens. Why do plants make such strong chemicals, and how does a remedy become a tested medicine?',
	level: 'advanced',
	minutes: 10,
	version: 1,
	requires: ['forests-and-biodiversity', 'enzymes'],
	metrics: [
		{ key: 'source', label: 'Source' },
		{ key: 'why', label: 'Why plants make it' },
		{ key: 'test', label: 'Proof' }
	],
	goals: [
		{ text: 'Tell primary from secondary metabolites', step: 2 },
		{ text: 'Explain why plants make defence chemicals', step: 3 },
		{ text: 'Name the three big families with examples', step: 4 },
		{ text: 'Explain how vinca alkaloids and taxol stop cell division', step: 6 },
		{ text: 'Describe how a remedy becomes a tested medicine', step: 8 }
	],
	steps: [
		{
			short: 'Three barks, a flower',
			chapter: 'problem',
			title: 'Medicine cabinet in the forest',
			body: [
				'Quinine, the old malaria drug, came from the bark of the cinchona tree. Aspirin’s ancestor came from willow bark. Two cancer drugs came from the Madagascar periwinkle, the pink <b>sadabahar</b> of Indian gardens.',
				'A plant cannot run from what eats it. <b>Why do plants make chemicals strong enough to act on a human body?</b>'
			],
			changes: ['+ three plants and the medicines from them', '+ ?'],
			metrics: { source: 'plants', why: '?', test: '?' },
			scene: { entities: threePlants(true) }
		},
		{
			short: 'Two kinds',
			chapter: 'explore',
			title: 'Everyday chemicals and special ones',
			body: [
				'Every plant cell has sugars, amino acids, fats and nucleic acids. It needs them to grow and get energy. These are <b>primary metabolites</b>.',
				'Many plants also make chemicals they do not need for basic growth, often found only in some species or tissues. These are <b>secondary metabolites</b>. NCERT’s list includes vinblastine and curcumin, from turmeric.'
			],
			changes: ['− plants', '+ table: primary and secondary metabolites'],
			metrics: { source: 'secondary metabolites', why: '?', test: '?' },
			scene: { entities: metabolites() }
		},
		{
			short: 'Defence',
			chapter: 'insight',
			title: 'Chemical weapons that stay put',
			body: [
				'A caterpillar chews a leaf and gets a mouthful of something bitter that upsets its gut or nerves. It moves on, or it dies. Plants whose chemicals drove off eaters, fungi and bacteria left more seeds, so these chemicals spread by <b>natural selection</b>.',
				'Some secondary metabolites do other jobs: pigments and scents draw pollinators. Chemicals that act on an insect’s nerves or cells can act on ours too.'
			],
			changes: ['− table', '+ leaf and insect', '+ arrow: the chemical drives it off'],
			metrics: { source: 'secondary metabolites', why: 'defence', test: '?' },
			scene: { entities: defence(1) }
		},
		{
			short: 'Three families',
			chapter: 'explore',
			title: 'Alkaloids, terpenes, phenolics',
			body: [
				'<b>Alkaloids</b> contain nitrogen and often taste bitter: caffeine, nicotine, quinine, morphine. <b>Terpenes</b> are built from units of five carbon atoms: menthol in mint, artemisinin, taxol, even rubber.',
				'<b>Phenolics</b> carry an –OH group on a benzene ring (a special ring of six carbon atoms): tannins in tea, curcumin in turmeric, salicin in willow bark.'
			],
			changes: ['− leaf and insect', '+ table of three families'],
			metrics: { source: 'secondary metabolites', why: 'defence', test: '?' },
			scene: { entities: families() }
		},
		{
			short: 'Quinine',
			chapter: 'explore',
			title: 'The fever tree',
			body: [
				'People in the Andes used cinchona bark against fevers, and by the 1600s it reached Europe. In 1820 two French chemists, Pelletier and Caventou, isolated the pure alkaloid: <b>quinine</b>.',
				'Pure quinine could be given in a measured dose. From the 1860s cinchona was planted in the Nilgiris and the Darjeeling hills to supply it in India.'
			],
			changes: ['− table', '+ timeline: bark, pure quinine, plantations in India'],
			metrics: { source: 'cinchona bark', why: 'defence', test: 'pure chemical' },
			scene: { entities: timeline() }
		},
		{
			short: 'Sadabahar',
			chapter: 'prove',
			title: 'A lucky observation',
			body: [
				'In the 1950s, researchers in Canada tested periwinkle extracts because the plant was a folk remedy for diabetes. It did little for blood sugar, but the treated rats’ <b>white blood cells</b> dropped. That pointed to cancers of white blood cells.',
				'The active alkaloids, <b>vinblastine</b> and <b>vincristine</b>, stop the spindle forming, so dividing cells cannot finish mitosis. <b>Taxol</b>, from yew bark, does the opposite: it freezes the spindle fibres so they cannot shorten. Fast-dividing cancer cells are hit hardest.'
			],
			changes: [
				'− timeline',
				'+ a cell in metaphase with its spindle highlighted',
				'+ how the drugs act'
			],
			metrics: { source: 'periwinkle, yew', why: 'defence', test: 'pure chemical' },
			scene: { entities: spindle() }
		},
		{
			short: 'More examples',
			chapter: 'explore',
			title: 'Reserpine, artemisinin, taxol',
			body: [
				'<b>Reserpine</b>, isolated in 1952 from sarpagandha (<i>Rauvolfia serpentina</i>), once treated high blood pressure; side effects mean it is rarely used now.',
				'<b>Artemisinin</b> came from sweet wormwood. In the 1970s <b>Tu Youyou</b> found a clue in a 4th-century Chinese text, extracted it at a low temperature, and won the 2015 Nobel Prize. Taxol was isolated by Monroe Wall and the Indian-born chemist <b>Mansukh Wani</b>.'
			],
			changes: ['− cell', '+ table: five medicines, their plants and uses'],
			metrics: { source: 'many plants', why: 'defence', test: 'pure chemical' },
			scene: { entities: drugs() }
		},
		{
			short: 'Remedy to medicine',
			chapter: 'technique',
			title: 'How a remedy becomes a medicine',
			body: [
				'A traditional use is a lead, not proof. Chemists extract the plant and <b>isolate</b> the one chemical that acts. It is tested on cells, then animals, then in <b>clinical trials</b> in people, which compare it with a dummy or an existing drug.',
				'Only then do regulators approve a <b>dose</b>. The amount of a chemical in a leaf varies with soil, season and plant, so a pure medicine is safer to measure.'
			],
			changes: ['− table', '+ six-stage pipeline from remedy to approved dose'],
			metrics: { source: 'many plants', why: 'defence', test: 'trials, dose' },
			scene: { entities: pipeline() }
		},
		{
			short: 'Not safe',
			chapter: 'insight',
			title: 'Natural is not the same as safe',
			body: [
				'The same defence chemicals can kill. Oleander, dhatura and castor grow in many Indian gardens and roadsides, and all three can kill. Herbal products can vary in strength and can interact with medicines.',
				'Plant knowledge has value, and who may own it has been fought over: patents on turmeric for wounds and on a neem extract were revoked in 1997 and 2000. That story is told in “Who owns a plant?”.'
			],
			callout: {
				kind: 'warn',
				text: 'This lesson explains how plant chemicals work. It is not health advice: decisions about any medicine or herbal product belong with a doctor.'
			},
			changes: ['− pipeline', '+ three poisonous plants'],
			metrics: { source: 'many plants', why: 'defence', test: 'trials, dose' },
			scene: { entities: poisons() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li><b>Primary metabolites</b> are in every cell; <b>secondary metabolites</b> mostly defend the plant.</li><li>Three families: <b>alkaloids</b> (with nitrogen), <b>terpenes</b>, <b>phenolics</b>.</li><li>Quinine (cinchona), aspirin’s ancestor salicin (willow), <b>vinblastine</b> and <b>vincristine</b> (sadabahar), reserpine (sarpagandha), <b>artemisinin</b> (Tu Youyou, 2015), taxol (yew).</li><li>Vinca alkaloids and taxol stop the <b>spindle</b>, so cells cannot divide.</li><li>Remedy → isolate → test → <b>clinical trials</b> → dose. Natural is not safe.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: Krakatoa’s islands were bare ash in 1883. How did a forest return?'
			},
			changes: ['~ the three plants again'],
			metrics: { source: 'many plants', why: 'defence', test: 'trials, dose' },
			scene: { entities: threePlants(false) }
		}
	],
	quiz: [
		{
			kind: 'choice',
			question:
				'Coffee plants make caffeine in their leaves and seeds. What is its most likely use to the plant?',
			choices: [
				{ text: 'An energy store for the seedling' },
				{ text: 'A defence that harms insects that eat it', correct: true },
				{ text: 'A pigment for photosynthesis' }
			],
			explain:
				'Caffeine is an alkaloid that is toxic to many insects, a typical secondary metabolite.'
		},
		{
			kind: 'choice',
			question: 'Why do drugs that block the spindle harm cancers more than most body tissues?',
			choices: [
				{ text: 'Cancer cells have no spindle' },
				{ text: 'The drugs only enter cancer cells' },
				{ text: 'Normal cells never divide' },
				{
					text: 'Cancer cells divide often, so more of them are caught mid-division',
					correct: true
				}
			],
			explain:
				'The drugs stop mitosis; fast-dividing cells are hit most, which is also why hair and blood cells can suffer.'
		},
		{
			kind: 'choice',
			question:
				'A herbal tea is made from a plant that contains a known medicine. Why is it not the same as taking the medicine?',
			choices: [
				{ text: 'The dose in the tea is unknown and varies', correct: true },
				{ text: 'Plants never contain the real chemical' },
				{ text: 'Boiling always destroys plant chemicals' }
			],
			explain: 'A medicine is a measured dose of a pure, tested chemical; a plant’s content varies.'
		},
		{
			kind: 'choice',
			question: 'Which pair is matched correctly?',
			choices: [
				{ text: 'Quinine: a terpene from willow' },
				{ text: 'Artemisinin: from sweet wormwood, against malaria', correct: true },
				{ text: 'Vincristine: from cinchona, against fever' },
				{ text: 'Reserpine: from the Pacific yew' }
			],
			explain: 'Tu Youyou isolated artemisinin from sweet wormwood; it treats malaria.'
		}
	]
};

export default lesson;
