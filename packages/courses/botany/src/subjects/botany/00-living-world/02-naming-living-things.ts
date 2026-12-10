import type { Entity } from '@dfs/engine';
import { leaf } from '@dfs/kit-bio-2d';
import { card, rect, segment, table, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Course map: curriculum/botany/README.md, module 00, naming-living-things.
 * Italic scientific names in pictures are KaTeX: `$\\textit{…}$`.
 *
 * Facts: Linnaeus, Species Plantarum (1753), the starting point of plant
 * names. Ocimum tenuiflorum L. (Sp. Pl. 1753) is the accepted name for holy
 * basil; Ocimum sanctum L. is a later synonym. The code is the International
 * Code of Nomenclature for algae, fungi, and plants (ICN; NCERT still calls it
 * ICBN). Bengal gram = chickpea (Cicer arietinum), green gram = mung bean
 * (Vigna radiata), black gram = urad (Vigna mungo).
 */

type Entities = Record<string, Entity>;

const it = (s: string) => `$\\textit{${s}}$`;

// Common names round the tulsi leaf. Same ids in steps 1 and 8 so they glide in.
const NAMES: [string, string, number, number][] = [
	['n0', 'tulsi', 230, 110],
	['n1', 'holy basil', 570, 110],
	['n2', 'thulasi', 230, 300],
	['n3', 'tulasi', 570, 300]
];

function oneLeaf(question: boolean): Entities {
	const out: Entities = {
		lf: leaf(400, 205, 'simple', { s: 0.7 })
	};
	for (const [id, name, x, y] of NAMES) {
		out[id] = card(x, y, name, { w: 150, h: 50, size: 18, tone: 'given' });
		out[`${id}L`] = segment(x + (x < 400 ? 78 : -78), y, x < 400 ? 360 : 440, 205, {
			width: 1.5,
			tone: 'muted',
			dashed: true
		});
	}
	if (question)
		out.q = text(400, 400, 'One plant. Which name does a botanist in Brazil use?', {
			size: 18,
			tone: 'unknown'
		});
	return out;
}

function confusion(): Entities {
	return {
		gram: card(200, 80, 'gram', { w: 140, h: 50, size: 20, tone: 'unknown' }),
		g1: card(85, 290, 'chickpea', { w: 120, h: 46, size: 16 }),
		g2: card(205, 290, 'mung bean', { w: 110, h: 46, size: 16 }),
		g3: card(325, 290, 'urad', { w: 110, h: 46, size: 16 }),
		gA1: segment(180, 106, 95, 264, { arrow: 'end', width: 2, tone: 'muted' }),
		gA2: segment(200, 106, 205, 264, { arrow: 'end', width: 2, tone: 'muted' }),
		gA3: segment(220, 106, 315, 264, { arrow: 'end', width: 2, tone: 'muted' }),
		gT1: text(85, 340, 'Bengal gram', { size: 14, bold: false }),
		gT2: text(205, 340, 'green gram', { size: 14, bold: false }),
		gT3: text(325, 340, 'black gram', { size: 14, bold: false }),
		basil: card(600, 80, 'basil', { w: 140, h: 50, size: 20, tone: 'unknown' }),
		b1: card(520, 290, 'sweet basil', { w: 140, h: 46, size: 16 }),
		b2: card(690, 290, 'holy basil', { w: 140, h: 46, size: 16 }),
		bA1: segment(585, 106, 530, 264, { arrow: 'end', width: 2, tone: 'muted' }),
		bA2: segment(615, 106, 680, 264, { arrow: 'end', width: 2, tone: 'muted' }),
		bT1: text(520, 340, 'to a cook in Italy', { size: 14, bold: false }),
		bT2: text(690, 340, 'to most people in India', { size: 14, bold: false }),
		note: text(400, 400, 'One name, several plants: as confusing as one plant, several names', {
			size: 16
		})
	};
}

function book(x: number, y: number): Entities {
	return {
		bk: rect(x, y, 150, 190, { tone: 'given', fill: 0.25, width: 2.5 }),
		bkSpine: segment(x + 16, y, x + 16, y + 190, { width: 2.5, tone: 'given' }),
		bkT1: text(x + 83, y + 70, 'Species', { size: 18 }),
		bkT2: text(x + 83, y + 96, 'Plantarum', { size: 18 }),
		bkT3: text(x + 83, y + 140, '1753', { size: 18, tone: 'accent' })
	};
}

function beforeLinnaeus(): Entities {
	return {
		long: card(400, 90, 'Before: a plant’s name was a Latin description, often a whole line long', {
			w: 700,
			h: 56,
			size: 17,
			tone: 'muted'
		}),
		...book(90, 170),
		who: text(470, 200, 'Carl Linnaeus, Sweden', { size: 18 }),
		who2: text(470, 236, 'listed every plant he knew', { size: 16, bold: false }),
		who3: text(470, 266, 'and gave each one a two-word name', { size: 16, bold: false }),
		gName: text(470, 340, it('Ocimum tenuiflorum'), { size: 26, tone: 'result' })
	};
}

function twoParts(): Entities {
	return {
		gName: text(250, 150, it('Ocimum'), { size: 34, tone: 'result' }),
		sName: text(520, 150, it('tenuiflorum'), { size: 34, tone: 'given' }),
		gBox: rect(140, 200, 220, 120, { tone: 'result', fill: 0.12, width: 2 }),
		sBox: rect(410, 200, 260, 120, { tone: 'given', fill: 0.12, width: 2 }),
		gT1: text(250, 232, 'genus', { size: 20, tone: 'result' }),
		gT2: text(250, 268, 'the group: all the basils', { size: 15, bold: false }),
		gT3: text(250, 294, 'capital letter', { size: 15, bold: false }),
		sT1: text(540, 232, 'species (specific epithet)', { size: 16, tone: 'given' }),
		sT2: text(540, 268, '“slender-flowered”: which basil', { size: 15, bold: false }),
		sT3: text(540, 294, 'small letter', { size: 15, bold: false }),
		gA: segment(250, 172, 250, 198, { arrow: 'end', width: 2, tone: 'result' }),
		sA: segment(520, 172, 530, 198, { arrow: 'end', width: 2, tone: 'given' }),
		bottom: text(400, 380, 'Two words: binomial nomenclature', { size: 20 })
	};
}

function relatives(): Entities {
	return {
		gName: text(200, 70, it('Ocimum'), { size: 28, tone: 'result' }),
		r1: text(110, 200, it('O. tenuiflorum'), { size: 20 }),
		r1b: text(110, 230, 'holy basil', { size: 15, bold: false }),
		r2: text(300, 200, it('O. basilicum'), { size: 20 }),
		r2b: text(300, 230, 'sweet basil', { size: 15, bold: false }),
		e1: segment(190, 90, 120, 180, { width: 2, tone: 'muted' }),
		e2: segment(210, 90, 290, 180, { width: 2, tone: 'muted' }),
		same: text(200, 290, 'same genus: close relatives', { size: 16, tone: 'result' }),
		div: segment(400, 60, 400, 330, { width: 1.5, tone: 'muted', dashed: true }),
		m1: text(600, 110, it('Mangifera indica'), { size: 22 }),
		m1b: text(600, 140, 'mango', { size: 15, bold: false }),
		m2: text(600, 210, it('Azadirachta indica'), { size: 22 }),
		m2b: text(600, 240, 'neem', { size: 15, bold: false }),
		diff: text(600, 290, 'same species word, different genera', { size: 16, tone: 'error' }),
		bottom: text(400, 385, 'The species word means something only after its genus', { size: 18 })
	};
}

function rules(): Entities {
	return {
		rules: table(
			110,
			60,
			[
				['Written as', 'Correct?'],
				[it('Mangifera indica'), 'yes: printed in italics'],
				[
					'$\\underline{\\text{Mangifera}}\\ \\underline{\\text{indica}}$',
					'yes: by hand, each word underlined'
				],
				[it('mangifera Indica'), 'no: genus needs the capital'],
				['Mangifera indica', 'no: in print it must be italic'],
				[`${it('Mangifera indica')} L.`, 'yes: L. = named by Linnaeus'],
				[it('M. indica'), 'yes, after the full name is given once']
			],
			{ colW: [250, 330], rowH: 48, header: true, size: 17 }
		)
	};
}

function theCode(): Entities {
	return {
		code: card(400, 80, 'International Code of Nomenclature (ICN)', {
			w: 520,
			h: 56,
			size: 18,
			tone: 'given'
		}),
		old: text(200, 230, it('Ocimum sanctum'), { size: 24, tone: 'muted' }),
		oldX: segment(95, 232, 305, 232, { width: 3, tone: 'error' }),
		oldL: text(200, 270, 'a later name, set aside', { size: 15, bold: false }),
		arr: segment(340, 230, 450, 230, { arrow: 'end', width: 3, tone: 'result' }),
		gName: text(600, 230, it('Ocimum tenuiflorum'), { size: 26, tone: 'result' }),
		acc: text(600, 270, 'the earlier name, so the accepted one', { size: 15, bold: false }),
		rule1: text(
			400,
			350,
			'One species, one correct name. Usually the earliest properly published name wins.',
			{
				size: 16
			}
		),
		rule2: text(400, 385, 'Plants: the code starts from Species Plantarum, 1753', {
			size: 16,
			bold: false
		})
	};
}

function backToBrazil(): Entities {
	const out: Entities = {
		lf: leaf(400, 185, 'simple', { s: 0.6 }),
		gName: text(400, 370, it('Ocimum tenuiflorum'), { size: 30, tone: 'result' }),
		world: text(400, 410, 'read the same way in Brazil, Kenya, Japan or India', {
			size: 16,
			bold: false
		})
	};
	for (const [id, name, x, y] of NAMES) {
		out[id] = card(x, y - 20, name, { w: 150, h: 50, size: 18, tone: 'given', alpha: 0.5 });
		out[`${id}L`] = segment(x + (x < 400 ? 78 : -78), y - 20, x < 400 ? 360 : 440, 185, {
			width: 1.5,
			tone: 'muted',
			dashed: true
		});
	}
	out.down = segment(400, 290, 400, 340, { arrow: 'end', width: 3, tone: 'result' });
	return out;
}

function recapScene(): Entities {
	return {
		gName: text(260, 200, it('Mangifera'), { size: 34, tone: 'result' }),
		sName: text(520, 200, it('indica'), { size: 34, tone: 'given' }),
		gT1: text(260, 250, 'genus', { size: 18, tone: 'result' }),
		sT1: text(520, 250, 'species', { size: 18, tone: 'given' }),
		bottom: text(400, 330, 'mango: one name, used by every botanist', { size: 18 })
	};
}

const lesson: LessonInput = {
	id: 'naming-living-things',
	title: 'One plant, many names: scientific names',
	summary:
		'Tulsi, holy basil, thulasi, tulasi: one plant, many names. How a two-word Latin name lets a botanist anywhere know exactly which plant you mean.',
	level: 'beginner',
	minutes: 7,
	version: 1,
	requires: ['is-it-alive'],
	metrics: [
		{ key: 'names', label: 'Names for tulsi' },
		{ key: 'sci', label: 'Scientific name' }
	],
	goals: [
		{ text: 'Explain why common names are not enough for science', step: 2 },
		{ text: 'Split a scientific name into genus and species', step: 4 },
		{ text: 'Write a scientific name correctly', step: 6 }
	],
	steps: [
		{
			short: 'Many names',
			chapter: 'problem',
			title: 'One plant, four names',
			body: [
				'The plant in many Indian courtyards is called tulsi in Hindi, thulasi in Tamil and Malayalam, and holy basil in English. Travel further and it has dozens more names.',
				'Now picture a botanist in Brazil reading a report about it. <b>How can she know exactly which plant you mean?</b>'
			],
			changes: ['+ a tulsi leaf', '+ four of its names'],
			metrics: { names: '4+', sci: '?' },
			scene: { entities: oneLeaf(true) }
		},
		{
			short: 'Names that mislead',
			chapter: 'explore',
			title: 'Common names cause trouble both ways',
			body: [
				'Names used in everyday speech are called <b>common names</b>. They change from language to language, and even from village to village.',
				'Worse, one name can mean different plants. “Gram” can be chickpea, mung bean or urad, depending on the word before it. Ask for basil in Italy and you get sweet basil, a different plant from tulsi.'
			],
			changes: [
				'− leaf and its names',
				'+ “gram” pointing to three plants',
				'+ “basil” pointing to two'
			],
			metrics: { names: '4+', sci: '?' },
			scene: { entities: confusion() }
		},
		{
			short: 'Linnaeus, 1753',
			chapter: 'derive',
			title: 'A short name for every plant',
			body: [
				'Early botanists wrote in Latin, the shared language of scholars in Europe. But a plant’s Latin “name” was a description of its leaves, stem and flowers, often a whole line long.',
				'In 1753 the Swedish botanist <b>Carl Linnaeus</b> published <i>Species Plantarum</i> (“the species of plants”). He listed every plant he knew and gave each a two-word name.'
			],
			changes: ['− gram and basil', '+ the book Species Plantarum', '+ a two-word name'],
			metrics: { names: '4+', sci: '?' },
			scene: { entities: beforeLinnaeus() }
		},
		{
			short: 'Genus + species',
			chapter: 'derive',
			title: 'What the two words mean',
			body: [
				'Holy basil is <i>Ocimum tenuiflorum</i>. The first word, <b>genus</b>, names a group of closely related plants: <i>Ocimum</i> is the basils. The second word, the <b>species</b> (or specific epithet), says which one: <i>tenuiflorum</i> means “slender-flowered”.',
				'A two-part name of this kind is called a <b>binomial</b>, and the system is <b>binomial nomenclature</b>.'
			],
			changes: ['− book', '~ the name splits into genus and species'],
			metrics: { names: '4+', sci: 'O. tenuiflorum' },
			scene: { entities: twoParts() }
		},
		{
			short: 'Relatives',
			chapter: 'insight',
			title: 'The genus shows family likeness',
			body: [
				'Sweet basil is <i>Ocimum basilicum</i>. Its genus matches holy basil’s, so the name alone tells you the two are close relatives.',
				'The species word means nothing by itself. Mango is <i>Mangifera indica</i> and neem is <i>Azadirachta indica</i>. Both have <i>indica</i> (“of India”), but they belong to different genera, and even different families.'
			],
			changes: ['− the boxes', '+ two basils under one genus', '+ mango and neem, both “indica”'],
			metrics: { names: '4+', sci: 'O. tenuiflorum' },
			scene: { entities: relatives() }
		},
		{
			short: 'Writing rules',
			chapter: 'technique',
			title: 'How to write a scientific name',
			body: [
				'The names are Latin, or made to look Latin, whatever the language around them. In print, both words are in <b>italics</b>. Written by hand, each word is <b>underlined separately</b>.',
				'The genus starts with a capital letter; the species does not. After the first full mention you may shorten the genus: <i>M. indica</i>. A name may end with who named it: “L.” stands for Linnaeus.'
			],
			changes: ['− basils, mango and neem', '+ a table: right and wrong ways to write a name'],
			metrics: { names: '4+', sci: 'O. tenuiflorum' },
			scene: { entities: rules() }
		},
		{
			short: 'One correct name',
			chapter: 'insight',
			title: 'Who decides the name?',
			body: [
				'Botanists follow an agreed rule book, the <b>International Code of Nomenclature for algae, fungi, and plants</b>. NCERT calls it the ICBN, its older name. Animals have their own code (the ICZN).',
				'Under the code each species has only one correct name, usually the earliest one properly published. Holy basil was also named <i>Ocimum sanctum</i>, and you may still see it on labels. But <i>Ocimum tenuiflorum</i> came first, so it is the accepted name.'
			],
			callout: {
				kind: 'warn',
				text: 'A scientific name is not a translation of the common name. Holy basil does not mean “Ocimum tenuiflorum”: they are two separate labels for the same plant.'
			},
			changes: ['− table', '+ the code', '+ an old name crossed out, the accepted one kept'],
			metrics: { names: '4+', sci: 'O. tenuiflorum' },
			scene: { entities: theCode() }
		},
		{
			short: 'Back to Brazil',
			chapter: 'insight',
			title: 'The answer for the botanist in Brazil',
			body: [
				'The botanist in Brazil does not need to know Hindi or Tamil. The report says <i>Ocimum tenuiflorum</i>, and that name points to one species and only one.',
				'The common names still matter in kitchens, markets and medicine. Scientists write the scientific name beside them, so everyone can check which plant is meant.'
			],
			changes: ['− code', '+ the tulsi leaf and its names again', '+ one scientific name below'],
			metrics: { names: '4+', sci: 'O. tenuiflorum' },
			scene: { entities: backToBrazil() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li><b>Common names</b> change between languages, and one name can mean several plants.</li><li>Linnaeus (<i>Species Plantarum</i>, 1753) gave each species a two-part name: <b>genus</b> + <b>species</b>. This is <b>binomial nomenclature</b>.</li><li>Print it in <b>italics</b> (by hand, underline each word); capital for the genus, small letter for the species: <i>Mangifera indica</i>.</li><li>An international code (<b>ICBN</b>, now the ICN) gives every plant one correct name.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: names are one part. How do biologists sort millions of species into groups inside groups?'
			},
			changes: ['− leaf and names', '+ mango’s name: genus and species'],
			metrics: { names: '4+', sci: 'O. tenuiflorum' },
			scene: { entities: recapScene() }
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'Which is the correct way to print the scientific name of the potato?',
			choices: [
				{ text: '<i>Solanum Tuberosum</i>' },
				{ text: '<i>Solanum tuberosum</i>', correct: true },
				{ text: 'Solanum tuberosum (upright letters)' },
				{ text: '<i>solanum tuberosum</i>' }
			],
			explain:
				'In print both words are italic, the genus has a capital letter and the species word does not.'
		},
		{
			kind: 'choice',
			question:
				'Brinjal is <i>Solanum melongena</i> and tomato is <i>Solanum lycopersicum</i>. What do the names tell you?',
			choices: [
				{ text: 'They are the same species' },
				{ text: 'Nothing: scientific names are chosen at random' },
				{ text: 'They are in the same genus, so they are close relatives', correct: true }
			],
			explain: 'The first word is the genus; sharing it means the two species are closely related.'
		},
		{
			kind: 'choice',
			question:
				'Rice is <i>Oryza sativa</i> and garden pea is <i>Pisum sativum</i>. Their species words are almost the same. What does that show?',
			choices: [
				{ text: 'Rice and pea are close relatives' },
				{ text: 'Nothing about relatedness: only the genus groups relatives', correct: true },
				{ text: 'One of the names must be wrong' },
				{ text: 'They belong to the same genus' }
			],
			explain:
				'A species word such as <i>sativa</i> (“cultivated”) is used in many genera; it means something only after its genus.'
		},
		{
			kind: 'choice',
			question:
				'You are writing <i>Azadirachta indica</i> (neem) by hand in an exam. What should you do?',
			choices: [
				{ text: 'Underline Azadirachta and indica separately', correct: true },
				{ text: 'Write it in capital letters' },
				{ text: 'Underline nothing; italics are only for print' },
				{ text: 'Put the whole name in quotation marks' }
			],
			explain:
				'By hand, each word of a scientific name is underlined separately in place of italics.'
		}
	]
};

export default lesson;
