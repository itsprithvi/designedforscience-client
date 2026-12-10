import type { Entity } from '@dfs/engine';
import { animal, lifeCycle, microbe } from '@dfs/kit-bio-2d';
import { circle, polygon, rect, segment, table, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Course map: curriculum/zoology/README.md, module 04, `germs`.
 * Built here from generic shapes: skin with a cut, the scale picture, the
 * roundworm, the Semmelweis bars and the soap molecules. Microbes, the
 * mosquito (insect silhouette) and the malaria cycle come from the bio kit.
 * Facts: NCERT Class 8 ch. 2 (Microorganisms: friend and foe), Class 9
 * ch. 13 / Class 12 ch. 7 (Human health and disease: typhoid Salmonella
 * typhi, malaria Plasmodium via female Anopheles, amoebiasis Entamoeba
 * histolytica, ringworm by fungi, roundworm Ascaris; dengue by Aedes).
 * Sizes: bacteria about 1–2 µm (E. coli about 2 µm long); influenza virus
 * about 0.1 µm; a human hair about 0.07 mm across (it varies widely).
 * Body bacteria roughly equal in number to human cells (Sender, Fuchs and
 * Milo 2016: about 38 million million bacteria, 30 million million cells).
 * Semmelweis, First Clinic, Vienna: maternal deaths 11.4 % in 1846, 1.27 %
 * in 1848 after chlorine hand-washing from May 1847. Soap: amphiphilic
 * molecules lift oils and disrupt lipid envelopes; scrub at least 20 s (CDC).
 */

type Entities = Record<string, Entity>;
const T = (x: number, y: number, s: string, size = 16, o: Record<string, unknown> = {}) =>
	text(x, y, s, { size, ...o });
// ── Step 1: skin and a cut ──────────────────────────────────────────────────
function skin(): Entities {
	const out: Entities = {
		skin: polygon([40, 200, 340, 200, 380, 300, 420, 200, 760, 200, 760, 380, 40, 380], {
			tone: 'given',
			fill: 0.25,
			width: 2.5
		}),
		skinL: T(200, 330, 'skin', 17, { tone: 'given' }),
		cutL: T(380, 340, 'a small cut', 16, { tone: 'error' }),
		q: T(400, 70, 'Germs everywhere. Why only sometimes an infection?', 19, { tone: 'unknown' }),
		key: T(620, 330, 'green: bacteria, enlarged', 15, { tone: 'muted', bold: false })
	};
	const spots = [80, 130, 175, 230, 290, 330, 450, 500, 560, 610, 660, 720];
	spots.forEach((x, i) => {
		out[`b${i}`] = rect(x - 7, 186 - (i % 3) * 8, 14, 7, { tone: 'result', fill: 0.6, width: 1.2 });
	});
	return out;
}

// ── Step 2: how small ───────────────────────────────────────────────────────
function scale(): Entities {
	// 2 units per micrometre: a 70 µm hair is 140 across; a 2 µm bacterium is 4.
	return {
		hair: circle(230, 225, 70, { tone: 'given', filled: true }),
		hairL: T(230, 330, 'a hair, end on: about 0.07 mm', 16, { tone: 'given' }),
		bac: rect(468, 223, 4, 2, { tone: 'result', fill: 1, width: 1 }),
		bacK: segment(470, 215, 520, 150, { width: 1.2, tone: 'muted' }),
		bacL: T(530, 140, 'a bacterium: about 0.002 mm', 16, { tone: 'result', anchor: 'start' }),
		virL: T(530, 290, 'a virus: about 0.0001 mm,', 16, { tone: 'unknown', anchor: 'start' }),
		virL2: T(530, 315, 'too small to show at this scale', 14, { anchor: 'start', bold: false }),
		h: T(400, 50, 'Drawn to the same scale', 17, { tone: 'muted' }),
		note: T(400, 405, '1 mm = 1000 micrometres (µm): a bacterium is about 2 µm long', 16)
	};
}

// ── Step 3: friends ─────────────────────────────────────────────────────────
function friends(): Entities {
	return {
		t: table(
			30,
			60,
			[
				['Microbe', 'Where', 'What it does for you'],
				['Gut bacteria', 'large intestine', 'break down fibre, make vitamin K'],
				['Lactobacillus', 'milk', 'turns milk into curd'],
				['Yeast', 'bread dough', 'makes bread rise'],
				['Skin bacteria', 'your skin', 'take the space harmful ones would use']
			],
			{ colW: [160, 150, 430], rowH: 52, size: 16 }
		),
		y: microbe(400, 360, 'yeast', { s: 0.55 }),
		yL: T(530, 360, 'budding yeast', 15, { anchor: 'start', bold: false })
	};
}

// ── Step 4: bacteria and viruses ────────────────────────────────────────────
function bacVir(): Entities {
	return {
		b: microbe(220, 170, 'bacillus', { s: 0.7, phase: 0.3 }),
		bT: T(220, 260, 'bacterium: a whole cell', 17, { tone: 'result' }),
		bN: T(220, 287, 'no nucleus; most can live alone', 15, { bold: false }),
		bD: T(220, 330, 'typhoid, cholera, tuberculosis', 15, { tone: 'muted' }),
		v: microbe(600, 170, 'virus', { s: 0.75 }),
		vT: T(600, 260, 'virus: not a cell', 17, { tone: 'unknown' }),
		vN: T(600, 287, 'multiplies only inside a living cell', 15, { bold: false }),
		vD: T(600, 330, 'cold, flu, measles, COVID-19', 15, { tone: 'muted' }),
		note: T(400, 400, 'Not to scale: the virus is about 20 times smaller', 15, {
			tone: 'muted',
			bold: false
		})
	};
}

// ── Step 5: fungi, protozoa and worms ───────────────────────────────────────
function others(): Entities {
	const worm: number[] = [];
	for (let i = 0; i <= 30; i++) worm.push(590 + i * 5, 170 + Math.sin(i * 0.45) * 18);
	return {
		f: microbe(165, 180, 'fungus', { s: 0.5 }),
		fT: T(165, 270, 'fungi', 17, { tone: 'given' }),
		fD: T(165, 297, 'ringworm, athlete’s foot', 15, { bold: false }),
		a: microbe(400, 175, 'amoeba', { s: 0.6 }),
		aT: T(400, 270, 'protozoa: one cell, with a nucleus', 17, { tone: 'teal' }),
		aD: T(400, 297, 'malaria, amoebic dysentery', 15, { bold: false }),
		w: polygon(worm, { open: true, tone: 'accent', width: 6 }),
		wT: T(665, 270, 'parasitic worms', 17, { tone: 'accent' }),
		wD: T(665, 297, 'roundworm, tapeworm', 15, { bold: false }),
		note: T(400, 380, 'Any living thing that causes a disease is a pathogen', 17, { tone: 'error' })
	};
}

// ── Step 6: how they travel ─────────────────────────────────────────────────
function routes(): Entities {
	return {
		t: table(
			50,
			60,
			[
				['Route', 'How', 'Examples'],
				['Air', 'droplets from coughs and sneezes', 'cold, flu, tuberculosis'],
				['Water and food', 'sewage in water, unwashed hands', 'cholera, typhoid'],
				['Touch', 'hands, shared towels', 'ringworm, conjunctivitis'],
				['Vectors', 'an animal carries it', 'malaria, dengue']
			],
			{ colW: [160, 320, 220], rowH: 54, size: 16 }
		),
		note: T(400, 370, 'Block the route and you block the disease', 17, { tone: 'accent' })
	};
}

// ── Step 7: the mosquito as a vector ────────────────────────────────────────
function malaria(active: number): Entities {
	return {
		c: lifeCycle(
			400,
			225,
			[
				'bites someone with malaria',
				'parasite grows inside',
				'bites a healthy person',
				'parasite multiplies in person'
			],
			{
				rx: 215,
				ry: 150,
				active
			}
		),
		m: animal(400, 215, 'insect', { s: 0.35, tone: 'muted' }),
		mL: T(400, 262, 'female Anopheles', 15, { tone: 'muted' })
	};
}

// ── Step 8: Semmelweis ──────────────────────────────────────────────────────
function semmelweis(): Entities {
	const base = 340;
	const k = 20; // 20 units per percentage point
	return {
		axis: segment(160, base, 640, base, { width: 2 }),
		b1: rect(220, base - 11.4 * k, 120, 11.4 * k, { tone: 'error', fill: 0.45, width: 2 }),
		b1v: T(280, base - 11.4 * k - 20, 'about 11 %', 17, { tone: 'error' }),
		b1L: T(280, base + 25, '1846', 16),
		b2: rect(460, base - 1.3 * k, 120, 1.3 * k, { tone: 'result', fill: 0.45, width: 2 }),
		b2v: T(520, base - 1.3 * k - 20, 'about 1 %', 17, { tone: 'result' }),
		b2L: T(520, base + 25, '1848', 16),
		h: T(400, 395, 'Mothers dying after giving birth, one Vienna ward', 16, { bold: false }),
		hw: T(520, 200, 'doctors wash hands', 16, { tone: 'result' }),
		hw2: T(520, 225, 'in chlorine from 1847', 16, { tone: 'result', bold: false })
	};
}

// ── Step 9: soap ────────────────────────────────────────────────────────────
function soap(broken: boolean): Entities {
	const out: Entities = {
		vir: circle(400, 220, 80, { tone: 'unknown', dashed: broken }),
		core: circle(400, 220, 35, { tone: 'unknown', filled: true }),
		vL: T(
			400,
			375,
			broken ? 'the fatty envelope breaks apart' : 'a virus with a fatty envelope',
			16,
			{
				tone: 'unknown'
			}
		),
		key1: T(110, 412, 'soap molecule:', 15, { anchor: 'start' }),
		keyH: circle(250, 410, 9, { tone: 'blue', filled: true }),
		keyT: segment(259, 410, 300, 410, { tone: 'given', width: 4 }),
		key2: T(310, 412, 'water-loving head, fat-loving tail', 15, { anchor: 'start', bold: false })
	};
	const n = 10;
	for (let i = 0; i < n; i++) {
		const a = (i / n) * Math.PI * 2;
		const rIn = broken ? 70 : 90;
		const rOut = rIn + 45;
		out[`t${i}`] = segment(
			400 + rIn * Math.cos(a),
			220 + rIn * Math.sin(a),
			400 + rOut * Math.cos(a),
			220 + rOut * Math.sin(a),
			{
				tone: 'given',
				width: 4
			}
		);
		out[`h${i}`] = circle(400 + (rOut + 9) * Math.cos(a), 220 + (rOut + 9) * Math.sin(a), 9, {
			tone: 'blue',
			filled: true
		});
	}
	return out;
}

const lesson: LessonInput = {
	id: 'germs',
	title: 'Germs: bacteria, viruses, fungi and protozoa',
	summary:
		'There are bacteria all over your skin right now, yet a cut only sometimes gets infected. Meet the microbes, the few that cause disease, how they travel, and why soap works.',
	level: 'beginner',
	minutes: 9,
	version: 1,
	requires: ['what-makes-an-animal'],
	metrics: [
		{ key: 'kind', label: 'Kind of germ' },
		{ key: 'route', label: 'Route' }
	],
	goals: [
		{ text: 'Say how small microbes are, and that most are harmless or helpful', step: 3 },
		{ text: 'Tell bacteria, viruses, fungi, protozoa and worms apart', step: 5 },
		{ text: 'Describe how pathogens spread, including by vectors', step: 7 },
		{ text: 'Explain why washing hands with soap works', step: 9 }
	],
	steps: [
		{
			short: 'On your skin',
			chapter: 'problem',
			title: 'A crowd you cannot see',
			body: [
				'Right now your skin is home to huge numbers of bacteria. They are on your hands, your phone and the food you eat.',
				'Yet most small cuts heal cleanly, and only some turn red, sore and full of pus. <b>If germs are everywhere, why do they only sometimes cause trouble?</b>'
			],
			changes: ['+ skin with bacteria on it', '+ a small cut', '+ the question'],
			metrics: { kind: '?', route: '?' },
			scene: { entities: skin() }
		},
		{
			short: 'How small',
			chapter: 'explore',
			title: 'Too small to see',
			body: [
				'<b>Microbes</b> (micro-organisms) are living things too small to see without a microscope. A typical bacterium is about 2 micrometres (µm) long: you could line up 500 of them across 1 mm.',
				'Viruses are smaller again, many around 0.1 µm. Next to the end of a single hair, a bacterium is a speck and a virus does not show at all.'
			],
			changes: ['− skin', '+ a hair, a bacterium and a virus, to scale'],
			metrics: { kind: 'microbes', route: '?' },
			scene: { entities: scale() }
		},
		{
			short: 'Mostly friends',
			chapter: 'explore',
			title: 'Most microbes are on your side',
			body: [
				'Your body carries roughly as many bacterial cells as human cells, most of them in your gut. They break down fibre you cannot digest and make some vitamins, such as vitamin K.',
				'Microbes turn milk into curd and make bread and idli batter rise. The bacteria on your skin take up space and food that harmful ones would otherwise use. <b>Most microbes are harmless or helpful.</b>'
			],
			changes: ['− scale picture', '+ table: useful microbes', '+ budding yeast'],
			metrics: { kind: 'mostly harmless', route: '?' },
			scene: { entities: friends() }
		},
		{
			short: 'Bacteria, viruses',
			chapter: 'explore',
			title: 'The troublemakers: bacteria and viruses',
			body: [
				'A microbe or other living thing that causes disease is a <b>pathogen</b>. People often call them germs. <b>Bacteria</b> are whole cells with no nucleus, and most can live on their own. Harmful ones cause typhoid, cholera and tuberculosis (TB).',
				'A <b>virus</b> is not a cell at all: just genetic material inside a protein coat. It cannot grow or multiply alone; it must get inside a living cell and make that cell build copies of it. Viruses cause colds, flu, measles and COVID-19.'
			],
			changes: ['− table', '+ a bacterium', '+ a virus'],
			metrics: { kind: 'bacteria, viruses', route: '?' },
			scene: { entities: bacVir() }
		},
		{
			short: 'Others',
			chapter: 'explore',
			title: 'Fungi, protozoa and worms',
			body: [
				'Some <b>fungi</b> grow on skin, causing ringworm and athlete’s foot. <b>Protozoa</b> are single cells with a nucleus, more like tiny animals; the one called <i>Plasmodium</i> causes malaria, and <i>Entamoeba</i> causes amoebic dysentery.',
				'<b>Parasitic worms</b>, such as roundworms and tapeworms, are animals; many live in the gut. Unlike the others, adult worms are big enough to see.'
			],
			callout: {
				kind: 'warn',
				text: 'Ringworm is not a worm. It is a fungus; the name comes from the ring-shaped rash it makes.'
			},
			changes: ['− bacterium and virus', '+ a fungus, an amoeba and a roundworm'],
			metrics: { kind: 'fungi, protozoa, worms', route: '?' },
			scene: { entities: others() }
		},
		{
			short: 'How they spread',
			chapter: 'explore',
			title: 'How germs travel',
			body: [
				'Pathogens spread from person to person in a few ways. Through the <b>air</b>, in droplets from coughs and sneezes. In <b>water and food</b>, when sewage gets into drinking water or unwashed hands prepare a meal. By <b>touch</b>, through hands and shared towels.',
				'Some ride on an animal that carries them from one person to the next. Such a carrier is a <b>vector</b>.'
			],
			changes: ['− fungus, amoeba and worm', '+ table: four routes'],
			metrics: { kind: 'pathogens', route: 'air, water, touch, vectors' },
			scene: { entities: routes() }
		},
		{
			short: 'Vectors',
			chapter: 'explore',
			title: 'A mosquito as a vector',
			body: [
				'Malaria is carried by the female <i>Anopheles</i> mosquito. Only females bite, because they need blood to make their eggs. When one bites a person with malaria, it sucks up <i>Plasmodium</i> with the blood. The parasite develops inside the mosquito.',
				'At her next meal she injects it into a new person. It multiplies in the liver and then in red blood cells. Dengue travels the same way in the <i>Aedes</i> mosquito, which is why stagnant water near homes matters.'
			],
			changes: ['− table', '+ the malaria cycle, with the mosquito'],
			metrics: { kind: 'Plasmodium (protozoan)', route: 'vector: mosquito' },
			scene: { entities: malaria(3) }
		},
		{
			short: 'Wash hands',
			chapter: 'prove',
			title: 'How we know: clean hands save lives',
			body: [
				'In the 1840s, many mothers in a Vienna hospital ward died of fever after giving birth. The doctor Ignaz Semmelweis noticed that doctors often came straight from examining dead bodies to delivering babies.',
				'In 1847 he made them wash their hands in a chlorine solution first. Deaths fell from about 11 % of mothers in 1846 to about 1 % in 1848. Germ theory had not yet been accepted; the hand-washing showed that something invisible was carried on hands.'
			],
			changes: ['− malaria cycle', '+ bars: deaths before and after hand-washing'],
			metrics: { kind: 'bacteria', route: 'touch' },
			scene: { entities: semmelweis() }
		},
		{
			short: 'Soap',
			chapter: 'insight',
			title: 'Why soap works',
			body: [
				'Germs stick to the oils and grime on your skin, and water alone slides off oil. A <b>soap molecule</b> has a head that mixes with water and a tail that mixes with oil and fat.',
				'The tails dig into the grime and lift it, germs and all, so water can rinse it away. Many viruses, including flu and the COVID-19 virus, have a fatty envelope; soap tails pull it apart. Scrub for at least 20 seconds, including between the fingers and under the nails.'
			],
			changes: ['− bars', '+ soap molecules around a virus', '~ the envelope breaks apart'],
			metrics: { kind: 'viruses, bacteria', route: 'blocked' },
			scene: { entities: soap(true) }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li><b>Microbes</b> are too small to see; most are harmless or helpful.</li><li>A <b>pathogen</b> causes disease: <b>bacteria</b> (cells without a nucleus), <b>viruses</b> (not cells; multiply only inside cells), <b>fungi</b>, <b>protozoa</b> and parasitic <b>worms</b>.</li><li>They spread through air, water and food, touch, and <b>vectors</b> such as the female <i>Anopheles</i> mosquito (malaria).</li><li>Soap lifts oily grime and breaks fatty virus envelopes.</li></ul>',
				'Back to the cut: skin is a wall, and a cut opens a door. Whether infection follows depends on how many germs get in, which kind, and your defences. So rinse a cut under clean running water.'
			],
			callout: {
				kind: 'next',
				text: 'Next: what your body does when germs get in, and why a cut swells and goes red.'
			},
			changes: ['− soap', '+ the skin and cut again'],
			metrics: { kind: 'pathogens', route: 'blocked by clean hands' },
			scene: { entities: skin() }
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'A doctor diagnoses ringworm on a child’s arm. What causes it?',
			choices: [
				{ text: 'A fungus', correct: true },
				{ text: 'A small worm under the skin' },
				{ text: 'A virus' },
				{ text: 'Dirty clothes alone' }
			],
			explain:
				'Ringworm is a fungal infection of the skin; the name comes only from its ring-shaped rash.'
		},
		{
			kind: 'choice',
			question: 'Which of these diseases is spread by a vector?',
			choices: [
				{ text: 'Cholera' },
				{ text: 'The common cold' },
				{ text: 'Malaria', correct: true },
				{ text: 'Ringworm' }
			],
			explain:
				'Malaria is carried from person to person by the female Anopheles mosquito; the others spread through water, air or touch.'
		},
		{
			kind: 'choice',
			question: 'Why does washing with soap remove germs far better than water alone?',
			choices: [
				{ text: 'Soap is a strong poison that kills every microbe' },
				{
					text: 'Soap molecules grip oily grime so water can rinse it away, and break fatty virus envelopes',
					correct: true
				},
				{ text: 'Soap makes the skin too hot for germs' }
			],
			explain:
				'One end of a soap molecule mixes with oil and the other with water, so oily dirt and the germs on it wash off.'
		},
		{
			kind: 'choice',
			question: 'Which statement about microbes is correct?',
			choices: [
				{ text: 'All bacteria cause disease' },
				{ text: 'Viruses are the smallest kind of bacteria' },
				{ text: 'Most microbes are harmless, and many are useful to us', correct: true }
			],
			explain:
				'Only a small minority of microbes are pathogens; gut bacteria, curd bacteria and yeast are helpful.'
		}
	]
};

export default lesson;
