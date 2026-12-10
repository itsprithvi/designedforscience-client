import type { Entity } from '@dfs/engine';
import { leaf, plant } from '@dfs/kit-bio-2d';
import { card, circle, panel, polygon, segment, table, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Course map: curriculum/botany/README.md, module 12, biosafety-and-biopiracy.
 * Turmeric root, rice grains, the patent document and the scales are generic
 * shapes; neem uses the kit's compound leaf.
 *
 * Facts: US patent 5,401,504 (1995) on using turmeric to heal wounds,
 * challenged by India's CSIR with old Indian texts, revoked by the US Patent
 * Office in 1997. European patent on a neem-oil method of controlling fungi
 * on plants (granted 1994 to W. R. Grace and the US Department of
 * Agriculture), opposed in 1995, revoked in 2000 (upheld on appeal in 2005).
 * US basmati patent to RiceTec (1997): after India's challenge, most claims
 * were withdrawn or rejected in 2001, leaving claims on three specific rice
 * lines. India's Traditional Knowledge Digital Library: CSIR and the
 * ministry now called AYUSH, set up in 2001. GEAC: Genetic Engineering
 * Appraisal Committee (NCERT: Approval), under the environment ministry.
 * Cartagena Protocol on Biosafety: adopted 2000, in force 2003. Nagoya
 * Protocol on access and benefit-sharing: adopted 2010, in force 2014.
 * NCERT: India has about 27 documented varieties of basmati. A patent
 * usually lasts 20 years.
 */

type Entities = Record<string, Entity>;

/** A turmeric rhizome: a few knobbly lobes. */
function turmeric(x: number, y: number): Entities {
	return {
		tu0: polygon(
			[x - 60, y, x - 20, y - 18, x + 30, y - 14, x + 60, y + 4, x + 20, y + 20, x - 40, y + 16],
			{
				tone: 'given',
				fill: 0.7,
				width: 2
			}
		),
		tu1: polygon([x - 10, y - 14, x - 2, y - 44, x + 14, y - 40, x + 12, y - 14], {
			tone: 'given',
			fill: 0.7,
			width: 2
		}),
		tu2: polygon([x + 34, y + 8, x + 60, y + 30, x + 72, y + 18, x + 52, y], {
			tone: 'given',
			fill: 0.7,
			width: 2
		})
	};
}

/** A patent document with a seal. */
function patentDoc(p: string, x: number, y: number, title: string, crossed = false): Entities {
	const out: Entities = {
		[`${p}d`]: card(x, y, title, { w: 170, h: 120, size: 15, tone: 'muted', crossed }),
		[`${p}s`]: circle(x + 60, y + 40, 12, { tone: 'error', filled: true, alpha: 0.6 })
	};
	return out;
}

// ── Step 1 ───────────────────────────────────────────────────────────────────
function opening(): Entities {
	return {
		...turmeric(150, 200),
		tuL: text(150, 260, 'turmeric (haldi)', { size: 16, tone: 'given' }),
		nm: leaf(400, 205, 'compound', { s: 0.6 }),
		nmL: text(400, 320, 'neem', { size: 16, tone: 'result' }),
		...patentDoc('p', 640, 200, 'PATENT'),
		pL: text(640, 290, 'granted abroad, 1990s', { size: 15, bold: false }),
		q: text(640, 100, '?', { size: 40, tone: 'unknown' }),
		foot: text(400, 395, 'Can anyone own a use that people have known for centuries?', { size: 17 })
	};
}

// ── Step 2: what a patent is ─────────────────────────────────────────────────
function patents(): Entities {
	return {
		...patentDoc('p', 200, 200, 'PATENT'),
		rules: panel(
			360,
			110,
			410,
			[
				'gives the owner sole rights to an invention',
				'usually for 20 years',
				'only for something new and not obvious',
				'already known = not patentable'
			],
			{ title: 'A patent', size: 15, lineH: 36, highlight: 3 }
		),
		foot: text(400, 400, 'Knowledge known before is called “prior art”', {
			size: 16,
			tone: 'accent'
		})
	};
}

// ── Step 3: turmeric and neem ────────────────────────────────────────────────
function cases(): Entities {
	return {
		...turmeric(130, 150),
		t1: text(130, 215, 'turmeric for wounds', { size: 15 }),
		t2: text(130, 240, 'US patent 1995', { size: 15, bold: false }),
		t3: text(130, 265, 'revoked 1997', { size: 16, tone: 'result' }),
		nm: leaf(400, 140, 'compound', { s: 0.4 }),
		n1: text(400, 215, 'neem oil against fungi', { size: 15 }),
		n2: text(400, 240, 'European patent 1994', { size: 15, bold: false }),
		n3: text(400, 265, 'revoked 2000', { size: 16, tone: 'result' }),
		r0: polygon([650, 120, 662, 105, 674, 120, 662, 175], { tone: 'muted', fill: 0.1, width: 2 }),
		r1: polygon([690, 120, 702, 105, 714, 120, 702, 175], { tone: 'muted', fill: 0.1, width: 2 }),
		b1: text(680, 215, 'basmati rice lines', { size: 15 }),
		b2: text(680, 240, 'US patent 1997', { size: 15, bold: false }),
		b3: text(680, 265, 'most claims gone 2001', { size: 16, tone: 'result' }),
		foot: text(400, 340, 'India won by showing the uses were already written down', {
			size: 16,
			tone: 'accent'
		}),
		foot2: text(400, 370, 'in old texts and known to farmers: prior art', {
			size: 16,
			tone: 'accent'
		})
	};
}

// ── Step 4: biopiracy and TKDL ───────────────────────────────────────────────
function tkdl(): Entities {
	return {
		c1: card(130, 130, 'traditional knowledge', { w: 220, h: 54, size: 15, tone: 'given' }),
		a1: segment(245, 130, 315, 130, { arrow: 'end', width: 2.5, tone: 'muted' }),
		c2: card(420, 130, 'TKDL database', { w: 190, h: 54, size: 15, tone: 'teal' }),
		a2: segment(520, 130, 590, 130, { arrow: 'end', width: 2.5, tone: 'muted' }),
		c3: card(680, 130, 'patent offices', { w: 170, h: 54, size: 15, tone: 'blue' }),
		info: panel(
			150,
			200,
			500,
			[
				'set up by India in 2001',
				'old remedies from Ayurveda, Unani, Siddha and more',
				'translated so patent examiners can search them',
				'stops a patent before it is granted'
			],
			{ title: 'Traditional Knowledge Digital Library', size: 15, lineH: 36 }
		)
	};
}

// ── Step 5: GEAC and biosafety ───────────────────────────────────────────────
function geac(): Entities {
	return {
		cot: plant(150, 230, 'dicot', { s: 0.6, flower: false }),
		cotL: text(150, 380, 'a new GM crop', { size: 15, bold: false }),
		a: segment(260, 230, 330, 230, { arrow: 'end', width: 2.5, tone: 'muted' }),
		chk: panel(
			350,
			100,
			420,
			[
				'lab and greenhouse tests',
				'small, contained field trials',
				'food and feed safety data',
				'effects on insects, soil, wild relatives'
			],
			{ title: 'GEAC review (India)', size: 15, lineH: 36 }
		),
		out: text(560, 340, 'approve, ask for more data, or refuse', { size: 16, tone: 'accent' }),
		ncert: text(560, 375, 'NCERT: Genetic Engineering Approval Committee', {
			size: 14,
			bold: false
		})
	};
}

// ── Step 6: treaties ─────────────────────────────────────────────────────────
function treaties(): Entities {
	return {
		t: table(
			60,
			90,
			[
				['Agreement', 'Year in force', 'About'],
				['Cartagena Protocol', '2003', 'safe movement of living GM'],
				['', '', 'organisms between countries'],
				['Nagoya Protocol', '2014', 'sharing the benefits from'],
				['', '', 'a country’s genetic resources']
			],
			{ colW: [210, 150, 320], rowH: 42, size: 15 }
		),
		ind: text(400, 340, 'India’s own law: the Biological Diversity Act, 2002', { size: 16 }),
		ind2: text(400, 370, 'outsiders need permission to use Indian bio-resources', {
			size: 15,
			bold: false
		})
	};
}

// ── Step 7: open questions ───────────────────────────────────────────────────
function questions(): Entities {
	return {
		beam: segment(220, 170, 580, 170, { width: 4, tone: 'ink' }),
		post: segment(400, 170, 400, 330, { width: 4, tone: 'ink' }),
		base: segment(340, 330, 460, 330, { width: 4, tone: 'ink' }),
		l: panel(
			60,
			200,
			300,
			['reward for costly research', 'pays for new varieties', 'encourages invention'],
			{
				title: 'For patents on plants',
				size: 15,
				lineH: 34
			}
		),
		r: panel(
			440,
			200,
			300,
			['seeds become costly', 'communities left out', 'who owns a living thing?'],
			{
				title: 'Worries',
				size: 15,
				lineH: 34
			}
		),
		foot: text(400, 405, 'Countries draw these lines differently; the debate is open', {
			size: 16,
			tone: 'accent'
		})
	};
}

function recapScene(): Entities {
	return {
		...turmeric(150, 200),
		nm: leaf(400, 205, 'compound', { s: 0.6 }),
		...patentDoc('p', 640, 200, 'PATENT', true),
		pL: text(640, 290, 'revoked', { size: 16, tone: 'result' }),
		foot: text(400, 395, 'prior art protects shared knowledge; GEAC and treaties guard safety', {
			size: 16
		})
	};
}

const lesson: LessonInput = {
	id: 'biosafety-and-biopiracy',
	title: 'Who owns a plant? Safety, patents and biopiracy',
	summary:
		'Patents abroad on turmeric, neem and basmati, and how India overturned them; traditional knowledge, GEAC, the Cartagena and Nagoya protocols, and the open questions of owning life.',
	level: 'advanced',
	minutes: 8,
	version: 1,
	requires: ['gm-crops'],
	metrics: [{ key: 'case', label: 'Case' }],
	goals: [
		{ text: 'Explain what a patent is and why prior art matters', step: 2 },
		{ text: 'Describe the turmeric, neem and basmati cases and define biopiracy', step: 4 },
		{ text: 'Say what GEAC and the Cartagena and Nagoya protocols do', step: 6 },
		{ text: 'Weigh the arguments about patents on plants', step: 7 }
	],
	steps: [
		{
			short: 'Haldi and neem',
			chapter: 'problem',
			title: 'A patent on turmeric?',
			body: [
				'Indian families have put turmeric (haldi) on cuts for centuries, and farmers have long used neem to protect crops. In the 1990s, patents were granted abroad on turmeric for healing wounds and on a neem-oil method for controlling fungi on crops.',
				'India challenged both, and won. <b>How can anyone patent a use that people have known for generations, and how was it undone?</b>'
			],
			changes: ['+ turmeric, neem and a patent', '+ a question mark'],
			metrics: { case: '?' },
			scene: { entities: opening() }
		},
		{
			short: 'Patents',
			chapter: 'explore',
			title: 'What a patent protects',
			body: [
				'A <b>patent</b> gives its owner the sole right to make, use or sell an invention, usually for 20 years. In return the invention is published for all to read.',
				'A patent is only meant for something <b>new</b> and not obvious. Anything already known, written down or in use, is <b>prior art</b>, and cannot be patented. The trouble is that patent examiners abroad could not easily find knowledge kept in Indian texts and villages.'
			],
			changes: ['− turmeric and neem', '+ the rules of a patent'],
			metrics: { case: 'patent' },
			scene: { entities: patents() }
		},
		{
			short: 'India wins',
			chapter: 'prove',
			title: 'The answer: proof it was known',
			body: [
				'The turmeric patent was granted in the USA in 1995. India’s Council of Scientific and Industrial Research (CSIR) showed old Sanskrit texts and a 1953 Indian journal article describing the use. The patent was revoked in 1997.',
				'The European neem patent was revoked in 2000. A US company’s 1997 patent on basmati rice lines lost most of its claims in 2001 after India’s challenge. India has many documented basmati varieties of its own; NCERT counts 27.'
			],
			changes: ['− patent rules', '+ three cases: turmeric, neem, basmati'],
			metrics: { case: 'turmeric, neem, basmati' },
			scene: { entities: cases() }
		},
		{
			short: 'Biopiracy',
			chapter: 'insight',
			title: 'Biopiracy, and a library against it',
			body: [
				'Using a country’s plants or its people’s knowledge for profit, without their permission and without sharing the benefit, is called <b>biopiracy</b>.',
				'To prevent it, India built the <b>Traditional Knowledge Digital Library</b> (TKDL) in 2001: old remedies from Ayurveda, Unani, Siddha and other systems, translated so patent offices can search them. Now a claim can be stopped before a patent is granted.'
			],
			changes: ['− three cases', '+ traditional knowledge → TKDL → patent offices'],
			metrics: { case: 'TKDL' },
			scene: { entities: tkdl() }
		},
		{
			short: 'GEAC',
			chapter: 'technique',
			title: 'Who decides if a GM crop is safe?',
			body: [
				'In India, a GM organism cannot be grown in open fields or sold without approval from the <b>Genetic Engineering Appraisal Committee</b> (GEAC) of the environment ministry. NCERT uses its older name, Genetic Engineering Approval Committee.',
				'The crop goes through lab and greenhouse tests and contained field trials. GEAC looks at food and feed safety and at effects on insects, soil and wild relatives. This kind of checking is called <b>biosafety</b>.'
			],
			changes: ['− TKDL', '+ a GM crop and the GEAC review'],
			metrics: { case: 'GEAC' },
			scene: { entities: geac() }
		},
		{
			short: 'Treaties',
			chapter: 'explore',
			title: 'Rules between countries',
			body: [
				'The <b>Cartagena Protocol on Biosafety</b> (in force 2003) sets rules for moving living GM organisms between countries: the importing country must be told and can decide.',
				'The <b>Nagoya Protocol</b> (in force 2014) says that those who use a country’s genetic resources must get permission and share the benefits fairly. India’s Biological Diversity Act of 2002 had already put these ideas into Indian law.'
			],
			changes: ['− GEAC', '+ a table of the two protocols', '+ India’s Biological Diversity Act'],
			metrics: { case: 'Cartagena, Nagoya' },
			scene: { entities: treaties() }
		},
		{
			short: 'Open questions',
			chapter: 'insight',
			title: 'Questions still argued',
			body: [
				'Supporters of patents on new plant varieties say they reward years of costly research. Critics worry that seeds become expensive and that the communities who kept a plant for centuries get nothing.',
				'Countries draw the line differently, for example on whether a plant variety itself can be patented. These are questions of values as well as science.'
			],
			callout: {
				kind: 'warn',
				text: 'Biopiracy is not the same as all research on traditional plants. Research done with permission and shared benefits is legal and welcome under the Nagoya Protocol.'
			},
			changes: ['− table', '+ arguments on each side'],
			metrics: { case: 'debated' },
			scene: { entities: questions() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>A <b>patent</b> is for something new; already-known knowledge is <b>prior art</b>.</li><li>Patents on turmeric (revoked 1997) and neem (revoked 2000) fell; the basmati patent lost most claims (2001).</li><li><b>Biopiracy</b>: using bio-resources or traditional knowledge without permission or benefit-sharing. India’s <b>TKDL</b> (2001) helps prevent it.</li><li><b>GEAC</b> approves GM organisms in India (<b>biosafety</b>).</li><li><b>Cartagena Protocol</b>: safe movement of GM organisms; <b>Nagoya Protocol</b>: benefit-sharing.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next module: plants, people and the planet, from how wild grasses became wheat to medicines from plants.'
			},
			changes: ['− arguments', '+ turmeric, neem and a revoked patent'],
			metrics: { case: 'turmeric, neem, basmati' },
			scene: { entities: recapScene() }
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'Why was the US patent on using turmeric to heal wounds revoked?',
			choices: [
				{ text: 'Turmeric was shown not to help wounds' },
				{ text: 'The use was already known and published in India: prior art', correct: true },
				{ text: 'Patents can never be granted on plants' },
				{ text: 'The patent had run out after 20 years' }
			],
			explain:
				'Old texts and an Indian journal article showed the use was not new, so it could not be patented.'
		},
		{
			kind: 'choice',
			question:
				'A company collects a medicinal plant and a tribe’s knowledge of it, then sells a drug from it with no permission and no payment to anyone. This is:',
			choices: [
				{ text: 'Biosafety' },
				{ text: 'Benefit-sharing' },
				{ text: 'Biopiracy', correct: true }
			],
			explain:
				'Using bio-resources or traditional knowledge without permission or a share of the benefits is biopiracy.'
		},
		{
			kind: 'choice',
			question: 'Which body must approve a GM crop before it can be grown commercially in India?',
			choices: [
				{ text: 'The Traditional Knowledge Digital Library' },
				{ text: 'The Genetic Engineering Appraisal Committee (GEAC)', correct: true },
				{ text: 'The Nagoya Protocol secretariat' },
				{ text: 'Any state seed shop' }
			],
			explain:
				'GEAC, under the environment ministry, reviews biosafety data and approves GM organisms for release in India.'
		},
		{
			kind: 'choice',
			question:
				'Which international agreement deals mainly with sharing the benefits of a country’s genetic resources?',
			choices: [
				{ text: 'The Cartagena Protocol' },
				{ text: 'The Biological Diversity Act' },
				{ text: 'The Nagoya Protocol', correct: true }
			],
			explain:
				'The Nagoya Protocol covers access and benefit-sharing; the Cartagena Protocol covers the safe movement of GM organisms.'
		}
	]
};

export default lesson;
