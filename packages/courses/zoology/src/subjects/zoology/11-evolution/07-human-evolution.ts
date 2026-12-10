import type { Entity, Tone } from '@dfs/engine';
import { animal } from '@dfs/kit-bio-2d';
import { circle, polygon, rect, segment, table, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Course map: curriculum/zoology/README.md, module 11, human-evolution.
 * Family trees, the hominin time bars, brain-size bars, the genome bar and
 * the schematic world map are built from segments, rects, polygons and text;
 * the human figure is the kit's `animal('human')`.
 * Facts (current consensus, ranges approximate): human–chimpanzee last common
 * ancestor roughly 6–7 million years ago (estimates span about 5–10).
 * Sahelanthropus tchadensis ≈ 7 Ma (Chad, 2001; upright walking debated).
 * Ardipithecus ≈ 5.8–4.4 Ma; Ar. ramidus "Ardi" 4.4 Ma, Ethiopia.
 * Australopithecus ≈ 4.2–2 Ma; A. afarensis "Lucy" ≈ 3.2 Ma, Hadar, Ethiopia,
 * found 1974; Laetoli footprints ≈ 3.66 Ma, Tanzania. Oldest stone tools
 * ≈ 3.3 Ma (Lomekwi, Kenya). Homo habilis ≈ 2.4–1.4 Ma. H. erectus ≈ 1.9 Ma
 * to ≈ 0.1 Ma; Dmanisi, Georgia ≈ 1.8 Ma; Acheulean tools at Attirampakkam
 * near Chennai ≈ 1.5 Ma (Pappu et al. 2011). Neanderthals ≈ 400,000–40,000
 * years ago. Denisovans known from Denisova Cave, Siberia. H. floresiensis
 * (Flores, Indonesia) ≈ 100,000–50,000 years ago. H. sapiens: Jebel Irhoud,
 * Morocco ≈ 300,000 (dated ≈ 315,000, Hublin et al. 2017). Neanderthal DNA
 * ≈ 1–2 % in people of non-African descent (Green et al. 2010; Prüfer et al.
 * 2014); Svante Pääbo, Nobel Prize 2022. Modern humans in Europe by ≈ 45,000
 * years ago, in Australia by at least ≈ 50,000 (some evidence earlier), in
 * the Americas by at least ≈ 15,000 (some evidence earlier).
 * Brain sizes: chimpanzee ≈ 400 cm³; Australopithecus ≈ 400–500 cm³; NCERT:
 * H. habilis 650–800 cm³, H. erectus ≈ 900 cm³, Neanderthal ≈ 1400 cm³;
 * modern humans ≈ 1350 cm³ on average (wide range).
 * NCERT: Dryopithecus and Ramapithecus ≈ 15 Ma. Current view: Ramapithecus
 * fossils (Siwalik Hills, India–Pakistan) are classed in Sivapithecus
 * (≈ 12.5–8.5 Ma), related to orangutans (Pilbeam 1982 face); Dryopithecus
 * is a European Miocene great ape (≈ 12–11 Ma) whose place on the tree is
 * debated.
 */

type Entities = Record<string, Entity>;
const R = (v: number) => Math.round(v * 10) / 10;
const it = (s: string) => `$\\textit{${s}}$`;

// ── Great-ape tree ──────────────────────────────────────────────────────────
interface TreeOpts {
	fossils?: boolean;
	hlHuman?: boolean;
}

function apeTree(o: TreeOpts = {}): Entities {
	const tip = (id: string, x: number, name: string, tone: Tone = 'ink'): Entities => ({
		[`${id}t`]: text(x, 70, name, { size: 16, tone })
	});
	const L = (
		id: string,
		x1: number,
		y1: number,
		x2: number,
		y2: number,
		tone: Tone = 'muted'
	): Entities => ({
		[id]: segment(x1, y1, x2, y2, { tone, width: 3 })
	});
	const out: Entities = {
		...tip('or', 120, 'orangutan'),
		...tip('go', 280, 'gorilla'),
		...tip('hu', 430, 'human', o.hlHuman ? 'accent' : 'ink'),
		...tip('ch', 570, 'chimpanzee'),
		...tip('bo', 700, 'bonobo'),
		...L('e1', 635, 170, 570, 90),
		...L('e2', 635, 170, 700, 90),
		...L('e3', 520, 240, 430, 90, o.hlHuman ? 'accent' : 'muted'),
		...L('e4', 520, 240, 635, 170),
		...L('e5', 400, 300, 280, 90),
		...L('e6', 400, 300, 520, 240),
		...L('e7', 260, 360, 120, 90),
		...L('e8', 260, 360, 400, 300),
		...L('e9', 260, 360, 260, 395),
		node: circle(520, 240, 10, { tone: 'accent', filled: true }),
		nodeT: text(640, 280, 'last common ancestor', { size: 15, tone: 'accent' }),
		nodeT2: text(640, 304, '≈ 6–7 million years ago', { size: 15, tone: 'accent' })
	};
	if (o.fossils) {
		out.siv = segment(182, 230, 215, 215, { tone: 'given', width: 3 });
		out.sivD = circle(215, 215, 7, { tone: 'given', filled: true });
		out.sivT = text(240, 140, it('Sivapithecus'), { size: 14, tone: 'given' });
		out.sivT1 = text(240, 162, `= ${it('Ramapithecus')}`, { size: 14, tone: 'given' });
		out.sivT2 = text(255, 184, '12–8 million yrs', { size: 14, tone: 'given', bold: false });
		out.dry = segment(450, 345, 490, 345, { tone: 'blue', width: 3, dashed: true });
		out.dryD = circle(450, 345, 7, { tone: 'blue', filled: true });
		out.dryQ = text(505, 345, '?', { size: 18, tone: 'blue', anchor: 'start' });
		out.dryT = text(420, 385, `${it('Dryopithecus')}, Europe, ≈ 12 million years:`, {
			size: 14,
			tone: 'blue',
			anchor: 'start'
		});
		out.dryT2 = text(420, 409, 'exact place on the tree debated', {
			size: 14,
			tone: 'blue',
			anchor: 'start',
			bold: false
		});
	}
	return out;
}

function opening(): Entities {
	return {
		ch: text(560, 90, 'chimpanzee', { size: 18 }),
		hu: animal(240, 200, 'human', { s: 0.9 }),
		ar: segment(520, 110, 320, 170, { arrow: 'end', tone: 'error', width: 3, dashed: true }),
		q: text(430, 175, '?', { size: 36, tone: 'unknown' }),
		k: text(560, 300, 'Did humans evolve', { size: 20, tone: 'unknown' }),
		k2: text(560, 330, 'from chimpanzees?', { size: 20, tone: 'unknown' })
	};
}

// ── Step 4: built for walking ───────────────────────────────────────────────
function upright(): Entities {
	return {
		hu: animal(110, 210, 'human', { s: 0.9 }),
		t: table(
			230,
			60,
			[
				['Feature', 'Chimpanzee', 'Human'],
				['hole for the spinal cord', 'towards the back', 'under the skull'],
				['backbone', 'C-shaped', 'S-shaped'],
				['hip bones', 'tall and narrow', 'short, bowl-shaped'],
				['thigh bones', 'straight down', 'angled in to the knees'],
				['big toe', 'grasping, to the side', 'in line, for push-off']
			],
			{ colW: [190, 165, 190], rowH: 52, header: true, size: 15 }
		),
		k: text(500, 400, 'each of these can be read from fossil bones', { size: 16, tone: 'accent' })
	};
}

// ── Time bars ───────────────────────────────────────────────────────────────
const TX = (ma: number) => R(80 + ((7.5 - ma) / 7.5) * 640);
interface Sp {
	id: string;
	name: string;
	from: number;
	to: number;
	tone: Tone;
}
const SPECIES: Sp[] = [
	{ id: 'sah', name: it('Sahelanthropus'), from: 7, to: 6, tone: 'muted' },
	{ id: 'ard', name: it('Ardipithecus'), from: 5.8, to: 4.4, tone: 'muted' },
	{ id: 'aus', name: it('Australopithecus'), from: 4.2, to: 2, tone: 'given' },
	{ id: 'hab', name: it('Homo habilis'), from: 2.4, to: 1.4, tone: 'accent' },
	{ id: 'ere', name: it('Homo erectus'), from: 1.9, to: 0.1, tone: 'accent' },
	{ id: 'nea', name: 'Neanderthals', from: 0.4, to: 0.04, tone: 'blue' },
	{ id: 'den', name: 'Denisovans', from: 0.2, to: 0.05, tone: 'blue' },
	{ id: 'flo', name: it('Homo floresiensis'), from: 0.1, to: 0.05, tone: 'teal' },
	{ id: 'sap', name: it('Homo sapiens'), from: 0.3, to: 0, tone: 'error' }
];

function timeBars(ids: string[], extra: Entities = {}, line = false): Entities {
	const out: Entities = {
		ax: segment(70, 370, 740, 370, { width: 2.5 }),
		axl: text(400, 418, 'million years ago', { size: 15, bold: false })
	};
	[7, 6, 5, 4, 3, 2, 1, 0].forEach((m) => {
		out[`tk${m}`] = segment(TX(m), 364, TX(m), 376, { width: 2 });
		out[`tl${m}`] = text(TX(m), 392, String(m), { size: 15, bold: false });
	});
	SPECIES.forEach((s, i) => {
		if (!ids.includes(s.id)) return;
		const y = 50 + i * 36;
		const x1 = TX(s.from);
		const x2 = TX(s.to);
		out[`${s.id}b`] = rect(x1, y - 10, Math.max(6, R(x2 - x1)), 20, {
			tone: s.tone,
			fill: 0.55,
			width: 1.5
		});
		out[`${s.id}n`] =
			x1 > 420
				? text(x1 - 10, y, s.name, {
						size: 15,
						anchor: 'end',
						tone: s.tone === 'muted' ? 'ink' : s.tone
					})
				: text(x2 + 10, y, s.name, {
						size: 15,
						anchor: 'start',
						tone: s.tone === 'muted' ? 'ink' : s.tone
					});
	});
	if (line) {
		out.now = segment(TX(0.05), 30, TX(0.05), 362, { tone: 'unknown', width: 2, dashed: true });
		out.nowT = text(TX(0.05) - 8, 20 + 10, '50,000 years ago', {
			size: 14,
			tone: 'unknown',
			anchor: 'end'
		});
	}
	return { ...out, ...extra };
}

// ── Step 6: brains ──────────────────────────────────────────────────────────
function brains(): Entities {
	const b: [string, number, string, Tone][] = [
		['chimpanzee', 400, '≈ 400', 'muted'],
		['Australopithecus', 450, '400–500', 'given'],
		['Homo habilis', 725, '650–800', 'accent'],
		['Homo erectus', 900, '≈ 900', 'accent'],
		['Neanderthal', 1400, '≈ 1,400', 'blue'],
		['modern human', 1350, '≈ 1,350', 'error']
	];
	const out: Entities = {
		h: text(400, 36, 'brain volume, cm³ (averages; individuals vary)', { size: 16 }),
		base: segment(210, 60, 210, 380, { width: 2 })
	};
	b.forEach(([n, v, l, t], i) => {
		const y = 80 + i * 52;
		const name = n === 'Australopithecus' || n.startsWith('Homo') ? it(n) : n;
		out[`n${i}`] = text(200, y, name, { size: 15, anchor: 'end' });
		out[`b${i}`] = rect(210, y - 14, R(v * 0.36), 28, { tone: t, fill: 0.5, width: 1.5 });
		out[`v${i}`] = text(R(220 + v * 0.36), y, l, { size: 15, anchor: 'start' });
	});
	out.k = text(470, 412, 'walking upright came millions of years before big brains', {
		size: 15,
		tone: 'accent'
	});
	return out;
}

// ── Step 8: Neanderthal DNA ─────────────────────────────────────────────────
function genome(): Entities {
	return {
		h: text(400, 60, 'the genome of a person of non-African descent', { size: 17 }),
		bar: rect(80, 110, 620, 50, { tone: 'error', fill: 0.35, width: 1.5 }),
		nea: rect(700, 110, 14, 50, { tone: 'blue', fill: 0.8, width: 1.5 }),
		bl: text(390, 135, 'from African ancestors of modern humans', { size: 16 }),
		nl: segment(707, 165, 707, 205, { tone: 'blue', width: 1.5 }),
		nt: text(707, 225, '≈ 1–2 % Neanderthal', { size: 16, tone: 'blue', anchor: 'end' }),
		k1: text(400, 290, 'Modern humans and Neanderthals met and had children together.', {
			size: 16,
			bold: false
		}),
		k2: text(400, 320, 'Some people in Oceania also carry several per cent Denisovan DNA.', {
			size: 16,
			bold: false
		}),
		k3: text(400, 380, 'Svante Pääbo: Nobel Prize 2022 for reading ancient genomes', {
			size: 16,
			tone: 'accent'
		})
	};
}

// ── Step 9: out of Africa (schematic map) ───────────────────────────────────
function worldMap(): Entities {
	return {
		af: polygon([330, 200, 420, 195, 470, 250, 450, 330, 410, 400, 380, 400, 350, 320, 310, 260], {
			tone: 'given',
			fill: 0.25,
			width: 1.5
		}),
		eu: polygon([320, 110, 400, 90, 440, 120, 420, 170, 340, 175], {
			tone: 'muted',
			fill: 0.15,
			width: 1.5
		}),
		as: polygon([450, 80, 640, 70, 700, 130, 650, 200, 590, 250, 560, 220, 490, 200, 450, 160], {
			tone: 'muted',
			fill: 0.15,
			width: 1.5
		}),
		au: polygon([640, 310, 720, 300, 740, 350, 690, 380, 640, 360], {
			tone: 'muted',
			fill: 0.15,
			width: 1.5
		}),
		am: polygon(
			[70, 80, 180, 70, 200, 150, 160, 210, 190, 280, 170, 380, 140, 380, 120, 280, 90, 190],
			{ tone: 'muted', fill: 0.15, width: 1.5 }
		),
		ji: circle(335, 215, 7, { tone: 'error', filled: true }),
		jit: text(200, 300, 'Jebel Irhoud, Morocco:', { size: 14, tone: 'error' }),
		jit2: text(200, 322, '≈ 300,000 years', { size: 14, tone: 'error', bold: false }),
		jl: segment(330, 222, 240, 286, { tone: 'error', width: 1.2 }),
		a1: segment(420, 210, 395, 150, { arrow: 'end', tone: 'error', width: 2.5 }),
		a1t: text(330, 60, 'Europe ≈ 45,000', { size: 14, tone: 'error' }),
		a2: segment(460, 240, 560, 210, { arrow: 'end', tone: 'error', width: 2.5 }),
		a3: segment(590, 240, 660, 315, { arrow: 'end', tone: 'error', width: 2.5 }),
		a3t: text(690, 398, 'Australia ≥ 50,000', { size: 14, tone: 'error' }),
		a4: segment(640, 90, 690, 40, { arrow: 'end', tone: 'error', width: 2.5, dashed: true }),
		a4b: segment(90, 40, 120, 80, { arrow: 'end', tone: 'error', width: 2.5, dashed: true }),
		a4t: text(150, 30, 'Americas ≥ 15,000, via Siberia', {
			size: 14,
			tone: 'error',
			anchor: 'start'
		}),
		n: text(560, 425, 'ages in years ago; schematic map, not to scale', {
			size: 14,
			bold: false,
			tone: 'muted'
		})
	};
}

// ── Step 11: recap ──────────────────────────────────────────────────────────
function recapScene(): Entities {
	return timeBars(
		SPECIES.map((s) => s.id),
		{
			k: text(560, 28, 'a bush, not a ladder', { size: 16, tone: 'unknown' })
		}
	);
}

const lesson: LessonInput = {
	id: 'human-evolution',
	title: 'Where humans came from',
	summary:
		'Humans did not evolve from chimpanzees: we share an ancestor that lived roughly 6–7 million years ago. Walking upright came first, big brains much later, and Homo sapiens arose in Africa.',
	level: 'advanced',
	minutes: 11,
	version: 1,
	requires: ['history-of-animal-life', 'how-species-form'],
	metrics: [
		{ key: 'when', label: 'When' },
		{ key: 'brain', label: 'Brain volume' }
	],
	goals: [
		{ text: 'Explain why humans did not descend from chimpanzees', step: 2 },
		{
			text: 'State what NCERT says about Dryopithecus and Ramapithecus and the current view',
			step: 3
		},
		{ text: 'Describe the order: upright walking first, big brains later', step: 6 },
		{ text: 'Outline the origin of Homo sapiens in Africa and its spread', step: 9 }
	],
	steps: [
		{
			short: 'From chimps?',
			chapter: 'problem',
			title: 'Did humans evolve from chimpanzees?',
			body: [
				'It is one of the most repeated ideas about evolution: “humans came from monkeys”, or from chimpanzees. If that were true, why are there still chimpanzees?',
				'Chimpanzees are our closest living relatives. <b>But are they our ancestors?</b>'
			],
			changes: ['+ a human, the word chimpanzee, and an arrow with a “?”'],
			metrics: { when: '?', brain: '?' },
			scene: { entities: opening() }
		},
		{
			short: 'Cousins',
			chapter: 'insight',
			title: 'Cousins, not grandparents',
			body: [
				'No. Humans and chimpanzees <b>share a common ancestor</b> that lived roughly 6–7 million years ago (estimates range from about 5 to 10 million). Its population split; one line led to us, the other to chimpanzees and bonobos.',
				'Both lines have been evolving for the same length of time since then. Chimpanzees are our cousins, not our grandparents. Gorillas branched off earlier, and orangutans earlier still.'
			],
			callout: {
				kind: 'warn',
				text: 'Myth: “humans descended from chimpanzees” (or from monkeys). We share ancestors with them; no living ape is our ancestor.'
			},
			changes: ['− the arrow', '+ the great-ape family tree', '+ the human–chimp common ancestor'],
			metrics: { when: '≈ 6–7 million years ago', brain: '?' },
			scene: { entities: apeTree({ hlHuman: true }) }
		},
		{
			short: 'NCERT’s apes',
			chapter: 'explore',
			title: 'Dryopithecus and Ramapithecus: then and now',
			body: [
				'NCERT names two fossil apes from about 15 million years ago: <i>Dryopithecus</i>, more ape-like, and <i>Ramapithecus</i>, which it calls more human-like. Know these names for the exam.',
				'Later finds changed the picture. <i>Ramapithecus</i> fossils, first found in the Siwalik Hills of India and Pakistan, are now placed in <i>Sivapithecus</i> (about 12–8 million years ago), whose face resembles an orangutan’s; it is seen as related to orangutans, not as a human ancestor. <i>Dryopithecus</i> was a European ape of about 12 million years ago whose exact place on the tree is still debated.'
			],
			changes: ['+ Sivapithecus on the orangutan branch', '+ Dryopithecus, placement uncertain'],
			metrics: { when: '≈ 12 million years ago', brain: '?' },
			scene: { entities: apeTree({ fossils: true }) }
		},
		{
			short: 'Built to walk',
			chapter: 'explore',
			title: 'How bones show upright walking',
			body: [
				'Walking on two legs, <b>bipedalism</b>, leaves marks all over the skeleton. The hole where the spinal cord leaves the skull (the foramen magnum) sits underneath, so the head balances on top. The backbone has an S-curve, the hip bones form a short bowl, the thigh bones angle in to the knees, and the big toe lines up with the others.',
				'So a fossil skull base, hip bone or foot can show whether its owner walked upright, even when the rest is missing.'
			],
			changes: [
				'− the tree',
				'+ an upright human',
				'+ a table: chimpanzee and human skeletons compared'
			],
			metrics: { when: '—', brain: '?' },
			scene: { entities: upright() }
		},
		{
			short: 'Upright first',
			chapter: 'prove',
			title: 'Lucy and the Laetoli footprints',
			body: [
				'<i>Sahelanthropus</i> (Chad, about 7 million years) may already have walked upright; that is debated. <i>Ardipithecus</i> (“Ardi”, Ethiopia, 4.4 million years) walked upright on the ground but kept a grasping big toe for climbing.',
				'In 1974 in Ethiopia, researchers found “Lucy”, a skeleton of <i>Australopithecus afarensis</i> about <b>3.2 million years</b> old. Her hip bones and thigh bone show upright walking, but her brain was about the size of a chimpanzee’s. At Laetoli in Tanzania, footprints about 3.66 million years old, pressed into volcanic ash, show upright walkers too.'
			],
			changes: ['− the table', '+ a time axis', '+ Sahelanthropus, Ardipithecus, Australopithecus'],
			metrics: { when: '≈ 3.2 million years ago (Lucy)', brain: '≈ 400–500 cm³' },
			scene: { entities: timeBars(['sah', 'ard', 'aus']) }
		},
		{
			short: 'Big brains later',
			chapter: 'insight',
			title: 'Big brains came much later',
			body: [
				'Brain size stayed near a chimpanzee’s, about 400–500 cm³, for millions of years after our ancestors stood up. It grew mainly in the last 2 million years, in the genus <i>Homo</i>: NCERT gives 650–800 cm³ for <i>Homo habilis</i> and about 900 cm³ for <i>Homo erectus</i>.',
				'Neanderthal brains averaged about 1,400 cm³, a little more than ours (about 1,350 cm³ on average). Brain size varies a lot between individuals and is not a measure of intelligence within a species.'
			],
			changes: ['− the time axis', '+ bars: brain volume from chimpanzee to modern human'],
			metrics: { when: '—', brain: '400 → 1,350 cm³' },
			scene: { entities: brains() }
		},
		{
			short: 'Early Homo',
			chapter: 'explore',
			title: 'Toolmakers and travellers: early Homo',
			body: [
				'The oldest known stone tools, about 3.3 million years old, are older than <i>Homo</i>. <i>Homo habilis</i> (“handy man”, about 2.4–1.4 million years ago) made simple stone tools. <i>Homo erectus</i> (from about 1.9 million years ago) had a body shaped much like ours and made teardrop-shaped hand axes.',
				'<i>Homo erectus</i> or close relatives were the first to leave Africa: by about 1.8 million years ago they reached Georgia, and later China and Java. Hand axes about 1.5 million years old have been found at Attirampakkam, near Chennai.'
			],
			changes: ['− the brains', '+ the time axis again, with Homo habilis and Homo erectus'],
			metrics: { when: '≈ 1.9 million years ago', brain: '≈ 900 cm³' },
			scene: { entities: timeBars(['sah', 'ard', 'aus', 'hab', 'ere']) }
		},
		{
			short: 'Neanderthals',
			chapter: 'prove',
			title: 'Neanderthals: our cousins, and partly our ancestors',
			body: [
				'Neanderthals lived in Europe and western and central Asia from about 400,000 to 40,000 years ago. They were built for cold, made fine stone tools, used fire and buried some of their dead. They were not our ancestors in a straight line but a sister group.',
				'In 2010 a team led by Svante Pääbo read the Neanderthal genome from DNA in fossil bones. People of non-African descent carry about <b>1–2 %</b> Neanderthal DNA, so the two groups met and had children together.'
			],
			changes: ['− the time axis', '+ a genome bar with a Neanderthal slice'],
			metrics: { when: '400,000–40,000 years ago', brain: '≈ 1,400 cm³' },
			scene: { entities: genome() }
		},
		{
			short: 'Out of Africa',
			chapter: 'explore',
			title: 'Homo sapiens: born in Africa, spread everywhere',
			body: [
				'The oldest known fossils of our own species, <i>Homo sapiens</i>, come from Jebel Irhoud in Morocco and are about <b>300,000 years</b> old. For most of our history we lived only in Africa, which is why African populations hold the most genetic variety.',
				'From roughly 70,000–50,000 years ago, groups spread out of Africa across Asia, reaching Australia by at least about 50,000 years ago and Europe by about 45,000. They entered the Americas from Siberia by at least about 15,000 years ago; some evidence points earlier.'
			],
			changes: ['− the genome bar', '+ a schematic world map with dates of spread'],
			metrics: { when: '≈ 300,000 years ago', brain: '≈ 1,350 cm³' },
			scene: { entities: worldMap() }
		},
		{
			short: 'A bush',
			chapter: 'insight',
			title: 'A bush, not a ladder',
			body: [
				'The familiar picture of an ape straightening step by step into a human is wrong. Human evolution branched like a bush, with several kinds of human alive at once.',
				'About 50,000 years ago, <i>Homo sapiens</i> shared the world with Neanderthals, Denisovans (known mostly from DNA in a Siberian cave) and the small <i>Homo floresiensis</i> of Flores, Indonesia. Today we are the only one left.'
			],
			callout: {
				kind: 'warn',
				text: 'Evolution has no goal and humans are not its end point. Every living species, chimpanzees included, is the current tip of its own branch.'
			},
			changes: ['− the map', '+ all the time bars', '+ a line at 50,000 years ago'],
			metrics: { when: '≈ 50,000 years ago', brain: '—' },
			scene: {
				entities: timeBars(
					SPECIES.map((s) => s.id),
					{},
					true
				)
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>Humans and chimpanzees <b>share a common ancestor</b> roughly 6–7 million years ago; we did not descend from chimpanzees.</li><li>NCERT’s <i>Ramapithecus</i> is now placed in <i>Sivapithecus</i>, related to orangutans; <i>Dryopithecus</i>’s place is debated.</li><li><b>Upright walking came first</b> (<i>Ardipithecus</i>, Lucy, about 3.2 million years); <b>big brains later</b> (<i>Homo habilis</i> 650–800 cm³, <i>H. erectus</i> about 900 cm³).</li><li><i>Homo erectus</i> or close relatives were the first known humans to leave Africa.</li><li><i>Homo sapiens</i>: Africa, about 300,000 years ago; spread out from roughly 70,000–50,000 years ago.</li><li>Non-Africans carry about 1–2 % Neanderthal DNA; the human tree is a bush.</li></ul>',
				'Next time you see the “march of progress” cartoon, you know why biologists wince at it.'
			],
			callout: {
				kind: 'next',
				text: 'Next module: animals in the wild: behaviour, populations and conservation.'
			},
			changes: ['− the 50,000-year line', '+ the full time chart as a revision card'],
			metrics: { when: 'now', brain: '≈ 1,350 cm³' },
			scene: { entities: recapScene() }
		}
	],
	quiz: [
		{
			kind: 'choice',
			question:
				'A friend asks, “If humans came from chimps, why are there still chimps?” What is the best reply?',
			choices: [
				{ text: 'Some chimps evolved into humans and others did not' },
				{
					text: 'Humans and chimps share an ancestor; both lines kept evolving separately',
					correct: true
				},
				{ text: 'Chimps are humans that stopped evolving' },
				{ text: 'Chimps are evolving into humans now' }
			],
			explain:
				'We are cousins of chimpanzees, sharing an ancestor that lived roughly 6–7 million years ago.'
		},
		{
			kind: 'choice',
			question: 'What do most researchers now think of NCERT’s Ramapithecus?',
			choices: [
				{ text: 'It is the direct ancestor of modern humans' },
				{ text: 'It was a kind of Neanderthal' },
				{ text: 'Its fossils belong to Sivapithecus, related to orangutans', correct: true },
				{ text: 'It never existed; the fossils were faked' }
			],
			explain:
				'More complete fossils showed an orangutan-like face, so Ramapithecus is now placed in Sivapithecus.'
		},
		{
			kind: 'choice',
			question: 'Lucy walked upright 3.2 million years ago. What does her skull tell us?',
			choices: [
				{
					text: 'Her brain was about the size of a chimpanzee’s, so walking upright came before big brains',
					correct: true
				},
				{ text: 'Her brain was as large as ours' },
				{ text: 'Big brains evolved first, then upright walking' },
				{ text: 'She could speak a language' }
			],
			explain:
				'Australopithecus brains were about 400–500 cm³; brains grew mainly in the last 2 million years.'
		},
		{
			kind: 'choice',
			question: 'What does the Neanderthal DNA in many living people show?',
			choices: [
				{ text: 'Neanderthals evolved into Europeans' },
				{ text: 'Modern humans evolved in Europe' },
				{ text: 'Everyone alive is about half Neanderthal' },
				{ text: 'Modern humans and Neanderthals met and had children together', correct: true }
			],
			explain: 'People of non-African descent carry about 1–2 % Neanderthal DNA from interbreeding.'
		}
	]
};

export default lesson;
