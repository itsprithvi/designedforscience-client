import type { Entity, Tone } from '@dfs/engine';
import { animal, lifeCycle, lungs, microbe } from '@dfs/kit-bio-2d';
import {
	axes,
	circle,
	plot,
	polygon,
	sample,
	segment,
	table,
	text,
	type Frame
} from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Course map: curriculum/zoology/README.md, module 09, `pathogens-and-diseases`.
 * Facts: NCERT Class 12 Biology ch. 7/8 "Human Health and Disease" (typhoid:
 * Salmonella typhi, Widal test; pneumonia: Streptococcus pneumoniae and
 * Haemophilus influenzae; common cold: rhinoviruses, 3–7 days; malaria:
 * Plasmodium, female Anopheles, sporozoites → liver → RBCs, haemozoin,
 * gametocytes, sexual stages in the mosquito; amoebiasis: Entamoeba
 * histolytica, houseflies as carriers; ascariasis; filariasis: Wuchereria;
 * ringworm: Microsporum, Trichophyton, Epidermophyton; Aedes for dengue and
 * chikungunya; Gambusia). Erythrocytic cycle: about 48 h for P. vivax,
 * about 72 h for P. malariae (WHO / CDC malaria biology). Rhinoviruses are
 * small (about 30 nm) and have no envelope, so the kit's enveloped `virus`
 * is not used for them; a hexagon is drawn instead.
 * The fever chart is a schematic, built from `plot` on a shared frame.
 */

type Entities = Record<string, Entity>;
const T = (x: number, y: number, s: string, size = 16, o: Record<string, unknown> = {}) =>
	text(x, y, s, { size, ...o });
const arrow = (x1: number, y1: number, x2: number, y2: number, tone: Tone = 'ink', width = 3) =>
	segment(x1, y1, x2, y2, { arrow: 'end', width, tone });

// ── Fever chart (steps 1, 4) ───────────────────────────────────────────────
const F: Frame = { x: 100, y: 95, w: 580, h: 220, xmin: 0, xmax: 8, ymin: 36, ymax: 41 };
const sxF = (v: number) => F.x + ((v - F.xmin) / (F.xmax - F.xmin)) * F.w;
const syF = (v: number) => F.y + F.h - ((v - F.ymin) / (F.ymax - F.ymin)) * F.h;

function peaks(period: number): number[] {
	const out: number[] = [];
	for (let t = 0.6; t < F.xmax; t += period) out.push(t);
	return out;
}
const fever = (period: number) => (t: number) =>
	37 + peaks(period).reduce((a, p) => a + 3 * Math.exp(-(((t - p) / 0.22) ** 2)), 0);

function feverChart(sp: 'vivax' | 'malariae' | 'puzzle'): Entities {
	const period = sp === 'malariae' ? 3 : 2;
	const out: Entities = {
		ax: axes(F, { xstep: 1, ystep: 1, xlabel: 'days', ylabel: 'body temperature (°C)' }),
		norm: segment(sxF(0), syF(37), sxF(8), syF(37), { tone: 'muted', width: 1.5, dashed: true }),
		normL: T(700, syF(37), '37 °C', 14, { tone: 'muted', anchor: 'start', bold: false }),
		curve: plot(F, sample(F, fever(period), 240), { tone: 'error', width: 3.5 })
	};
	if (sp === 'puzzle') {
		out.q = T(400, 40, 'Fever, then normal, then fever again. Why?', 20, { tone: 'unknown' });
		return out;
	}
	peaks(period).forEach((p, i) => {
		out[`burst${i}`] = circle(sxF(p), 392, 9, { tone: 'error', filled: true });
	});
	out.burstL = T(400, 420, 'red dots: parasites burst out of red cells together', 15, {
		bold: false
	});
	out.q = T(
		400,
		40,
		sp === 'vivax' ? 'P. vivax: about every 48 hours' : 'P. malariae: about every 72 hours',
		20,
		{ tone: 'accent' }
	);
	return out;
}

// ── Steps 2: the bite ──────────────────────────────────────────────────────
function bite(): Entities {
	return {
		mos: animal(190, 190, 'insect', { s: 0.9, tone: 'muted' }),
		mosL: T(190, 300, 'female Anopheles mosquito', 16, { tone: 'muted' }),
		hum: animal(610, 190, 'human', { s: 0.9 }),
		humL: T(610, 300, 'a person', 16),
		a: arrow(320, 190, 480, 190, 'error'),
		aL: T(400, 160, 'bite', 16, { tone: 'error' }),
		para: T(400, 360, 'Plasmodium: a single-celled parasite (a protozoan)', 17, {
			tone: 'unknown'
		}),
		note: T(400, 395, 'it rides in the mosquito’s saliva', 15, { bold: false })
	};
}

// ── Steps 3, 5, recap: the life cycle ──────────────────────────────────────
const STAGES = [
	'bite: sporozoites',
	'liver cells',
	'red blood cells',
	'gametocytes',
	'mosquito gut',
	'salivary glands'
];
function cycle(active: number, sides = true): Entities {
	const out: Entities = {
		c: lifeCycle(400, 230, STAGES, { title: 'Plasmodium', active, rx: 200, ry: 145 })
	};
	if (sides) {
		out.inP = T(725, 230, 'in a person', 16, { tone: 'error' });
		out.inM = T(75, 230, 'in the', 16, { tone: 'muted' });
		out.inM2 = T(75, 252, 'mosquito', 16, { tone: 'muted' });
	}
	return out;
}

// ── Step 6: two mosquitoes ─────────────────────────────────────────────────
function mosquitoes(): Entities {
	return {
		t: table(
			50,
			70,
			[
				['', 'Anopheles', 'Aedes'],
				['Carries', 'malaria (Plasmodium)', 'dengue, chikungunya (viruses)'],
				['Bites mostly', 'from dusk to dawn', 'by day'],
				['Lays eggs in', 'standing fresh water', 'water held in pots, coolers, tyres']
			],
			{ colW: [160, 230, 310], rowH: 56, size: 16 }
		),
		note: T(400, 340, 'Only the female bites: she needs blood to make her eggs', 16),
		note2: T(400, 375, 'No standing water, no new mosquitoes', 17, { tone: 'result' })
	};
}

// ── Step 7: typhoid ────────────────────────────────────────────────────────
function typhoid(): Entities {
	return {
		b: microbe(400, 160, 'bacillus', { s: 0.8 }),
		bL: T(400, 70, 'Salmonella typhi: a rod-shaped bacterium', 17, { tone: 'given' }),
		r1: T(170, 270, 'dirty water or food', 16),
		r1a: arrow(250, 270, 330, 270),
		r2: T(420, 270, 'small intestine', 16),
		r2a: arrow(500, 270, 560, 270),
		r3: T(650, 270, 'blood, whole body', 16),
		sym: T(400, 330, 'long high fever, weakness, stomach pain, headache', 16, { bold: false }),
		test: T(400, 375, 'confirmed by the Widal test (NCERT)', 17, { tone: 'accent' })
	};
}

// ── Step 8: air: cold and pneumonia ────────────────────────────────────────
function hexagon(cx: number, cy: number, r: number): number[] {
	const out: number[] = [];
	for (let i = 0; i < 6; i++) {
		const a = (Math.PI / 3) * i + Math.PI / 6;
		out.push(Math.round(cx + r * Math.cos(a)), Math.round(cy + r * Math.sin(a)));
	}
	return out;
}
function airborne(): Entities {
	return {
		rh: polygon(hexagon(130, 110, 42), { tone: 'unknown', fill: 0.25, width: 2.5 }),
		rhL: T(130, 180, 'rhinovirus', 16, { tone: 'unknown' }),
		cold: T(130, 230, 'common cold:', 16, { anchor: 'middle' }),
		cold2: T(130, 255, 'nose and throat', 15, { bold: false }),
		pn: T(130, 320, 'pneumonia:', 16),
		pn2: T(130, 345, 'alveoli fill with fluid', 15, { bold: false }),
		pn3: T(130, 370, '(often bacteria)', 15, { bold: false }),
		l: lungs(520, 225, {
			s: 0.8,
			highlight: ['alveoli', 'trachea'],
			labels: ['alveoli', 'trachea']
		})
	};
}

// ── Step 9: worms, protozoa, fungi ─────────────────────────────────────────
function others(): Entities {
	return {
		t: table(
			30,
			50,
			[
				['Disease', 'Caused by', 'Spread by'],
				['amoebiasis', 'Entamoeba (protozoan)', 'food and water dirtied by faeces; flies'],
				['ascariasis', 'Ascaris (roundworm)', 'eggs in soil, on unwashed vegetables'],
				['filariasis', 'Wuchereria (filarial worm)', 'bites of mosquitoes (mainly Culex)'],
				['ringworm', 'fungi (e.g. Trichophyton)', 'shared towels, combs; warm damp skin']
			],
			{ colW: [140, 240, 360], rowH: 58, size: 15 }
		),
		note: T(
			400,
			380,
			'Filariasis blocks lymph vessels, so legs can swell hugely: elephantiasis',
			15,
			{
				bold: false
			}
		),
		note2: T(400, 410, 'Ringworm is a fungus, not a worm', 15, { tone: 'accent' })
	};
}

// ── Step 10: route → prevention ────────────────────────────────────────────
function routes(): Entities {
	return {
		t: table(
			40,
			60,
			[
				['How it spreads', 'Examples', 'What stops it'],
				['water and food', 'typhoid, amoebiasis, ascariasis', 'safe water, toilets, washing hands'],
				['air and droplets', 'cold, pneumonia', 'covering coughs, fresh air'],
				['insect bites', 'malaria, dengue, filariasis', 'nets, repellent, no standing water'],
				['touch, shared things', 'ringworm', 'own towel and comb, dry skin']
			],
			{ colW: [170, 270, 280], rowH: 56, size: 15 }
		),
		note: T(400, 375, 'Know the route, and you know how to block it', 18, { tone: 'result' })
	};
}

const lesson: LessonInput = {
	id: 'pathogens-and-diseases',
	title: 'Why malaria fever comes in waves',
	summary:
		'Malaria fever rises and falls on a timetable. Follow the malaria parasite from mosquito to liver to blood and back, see why the fever comes in waves, and meet the other common diseases by how they spread.',
	level: 'intermediate',
	minutes: 10,
	version: 1,
	requires: ['germs'],
	metrics: [
		{ key: 'pathogen', label: 'Pathogen' },
		{ key: 'spread', label: 'Spread by' }
	],
	goals: [
		{ text: 'Trace the malaria parasite through the mosquito and the human body', step: 3 },
		{ text: 'Explain why malaria fever comes in waves', step: 4 },
		{ text: 'Tell the mosquitoes behind malaria and dengue apart', step: 6 },
		{ text: 'Name the cause and route of typhoid, pneumonia and the common cold', step: 8 },
		{ text: 'Link the way a disease spreads to the way it is prevented', step: 10 }
	],
	steps: [
		{
			short: 'Fever in waves',
			chapter: 'problem',
			title: 'A fever that keeps a timetable',
			body: [
				'Most fevers rise and stay up for a few days. Malaria is strange. A person shivers, burns with fever, sweats, and then feels nearly normal for a day or more. Then it all comes back, often at about the same hour.',
				'Doctors noticed this rhythm long before anyone knew what caused it. <b>Why would a fever come in waves?</b>'
			],
			changes: ['+ a temperature chart over eight days', '+ fever spikes every two days'],
			metrics: { pathogen: '?', spread: '?' },
			scene: { entities: feverChart('puzzle') }
		},
		{
			short: 'The culprit',
			chapter: 'explore',
			title: 'A parasite that rides a mosquito',
			body: [
				'Malaria is caused by <b><i>Plasmodium</i></b>, a single-celled parasite (a protozoan). It is carried by the female <i>Anopheles</i> mosquito. When she bites, a few parasites slide into your blood with her saliva.',
				'An animal that carries a disease from one host to another without being the main sufferer is a <b>vector</b>. Several <i>Plasmodium</i> species infect people; in India the common ones are <i>P. vivax</i> and <i>P. falciparum</i>, the more dangerous.'
			],
			changes: ['− chart', '+ a mosquito, a person and the bite'],
			metrics: { pathogen: 'Plasmodium', spread: 'mosquito bite' },
			scene: { entities: bite() }
		},
		{
			short: 'Liver, then blood',
			chapter: 'explore',
			title: 'First the liver, then the red cells',
			body: [
				'The parasites that enter with the bite are called <b>sporozoites</b>. Within minutes to hours they reach the liver and hide inside liver cells, multiplying quietly for about one to two weeks. The person feels nothing yet.',
				'Then thousands burst out and invade <b>red blood cells</b>. Inside each red cell they feed on haemoglobin and multiply again, until the cell bursts and frees new parasites to enter fresh red cells.'
			],
			changes: ['− mosquito and person', '+ the life cycle as a ring', '~ highlight: liver cells'],
			metrics: { pathogen: 'Plasmodium', spread: 'mosquito bite' },
			scene: { entities: cycle(1) }
		},
		{
			short: 'Why waves',
			chapter: 'derive',
			title: 'Why the fever keeps time',
			body: [
				'The parasites in the blood move through their cycle <b>in step</b>, so millions of red cells burst at about the same moment. Waste from the parasites floods the blood, including a pigment NCERT names as the toxin, <b>haemozoin</b>. The immune system answers with chills and a spike of fever.',
				'Then the new parasites hide inside fresh red cells, and the fever falls until the next burst. Switch the species to compare: <i>P. vivax</i> repeats about every 48 hours, <i>P. malariae</i> about every 72.'
			],
			callout: {
				kind: 'tip',
				text: 'NCERT describes the fever as recurring “every three to four days”: counted the old way (the first day included), a 48-hour cycle gives fever on day 1, day 3, day 5 (every third day) and a 72-hour cycle on day 1, day 4, day 7 (every fourth day). <i>P. falciparum</i> often gives a less regular pattern.'
			},
			changes: [
				'+ the fever chart again',
				'+ red dots where the red cells burst',
				'+ a toggle for the species'
			],
			metrics: { pathogen: 'Plasmodium', spread: 'mosquito bite' },
			interact: {
				kind: 'toggle',
				key: 'sp',
				label: 'Species',
				value: 'vivax',
				options: [
					{ value: 'vivax', label: 'P. vivax' },
					{ value: 'malariae', label: 'P. malariae' }
				]
			},
			scene: { entities: feverChart('vivax') },
			live: (v) => ({
				scene: { entities: feverChart(String(v.sp) === 'malariae' ? 'malariae' : 'vivax') }
			})
		},
		{
			short: 'Back to the mosquito',
			chapter: 'explore',
			title: 'The mosquito finishes the cycle',
			body: [
				'Some parasites in the blood turn into male and female forms, <b>gametocytes</b>. They cause no illness themselves. When another female <i>Anopheles</i> drinks that blood, they reach her gut and form male and female gametes, which fuse; the zygote grows into new sporozoites that move to her <b>salivary glands</b>.',
				'So <i>Plasmodium</i> needs both hosts: it reproduces sexually in the mosquito and asexually in us. Break either half and the cycle stops.'
			],
			changes: ['− fever chart', '+ the life cycle again', '~ highlight: mosquito gut'],
			metrics: { pathogen: 'Plasmodium', spread: 'mosquito bite' },
			scene: { entities: cycle(4) }
		},
		{
			short: 'Dengue and Aedes',
			chapter: 'explore',
			title: 'A different mosquito: dengue',
			body: [
				'<b>Dengue</b> also brings a high fever, but it is caused by a virus, and it is carried by a different mosquito, <b><i>Aedes</i></b>, which bites mostly by day. <i>Aedes</i> also spreads chikungunya.',
				'Both mosquitoes lay eggs in water, and their young live there for about a week. <i>Aedes</i> favours small pools in pots, coolers, flower vases and old tyres, which is why dengue rises after the monsoon in towns.'
			],
			callout: {
				kind: 'warn',
				text: 'A fever in an area with malaria or dengue needs a doctor and a blood test, not a guess. Both can be tested for quickly, and both are far safer when treated early.'
			},
			changes: ['− life cycle', '+ a table comparing Anopheles and Aedes'],
			metrics: { pathogen: 'dengue virus', spread: 'Aedes bite' },
			scene: { entities: mosquitoes() }
		},
		{
			short: 'Typhoid',
			chapter: 'explore',
			title: 'Typhoid: a fever from water',
			body: [
				'<b>Typhoid</b> is caused by a bacterium, <i>Salmonella typhi</i>. It enters with food or water dirtied by the faeces of an infected person, settles in the small intestine and spreads through the blood.',
				'It brings a high fever lasting days, weakness, stomach pain and headache; in severe cases the gut wall can tear. The test NCERT names is the <b>Widal test</b>; doctors today often add a blood culture. A typhoid vaccine exists.'
			],
			callout: {
				kind: 'insight',
				text: 'Some people carry typhoid bacteria without feeling ill. In the early 1900s a cook in New York, Mary Mallon, infected dozens of people this way, and became known as “Typhoid Mary”.'
			},
			changes: ['− table', '+ Salmonella typhi', '+ its route through the body'],
			metrics: { pathogen: 'Salmonella typhi', spread: 'water and food' },
			scene: { entities: typhoid() }
		},
		{
			short: 'Through the air',
			chapter: 'explore',
			title: 'Cold and pneumonia: carried on a breath',
			body: [
				'The <b>common cold</b> is caused by viruses, mostly <b>rhinoviruses</b> (<i>rhino</i> = nose). They infect the nose and throat, not the lungs: a blocked, running nose, sore throat, cough, for about 3 to 7 days.',
				'<b>Pneumonia</b> goes deeper. Bacteria such as <i>Streptococcus pneumoniae</i> and <i>Haemophilus influenzae</i> (and also some viruses) infect the alveoli, the tiny air sacs, which fill with fluid. Breathing gets hard; it needs a doctor. Both spread through droplets from coughs and sneezes, and on shared cups and hands.'
			],
			changes: ['− typhoid', '+ a rhinovirus', '+ lungs with the alveoli and trachea marked'],
			metrics: { pathogen: 'viruses, bacteria', spread: 'droplets' },
			scene: { entities: airborne() }
		},
		{
			short: 'Worms and fungi',
			chapter: 'explore',
			title: 'Protozoa, worms and fungi',
			body: [
				'<b>Amoebiasis</b> is a protozoan in the large intestine; houseflies can carry it onto food. <b>Ascariasis</b> is a roundworm whose eggs pass out in faeces and come back on unwashed vegetables.',
				'<b>Filariasis</b> worms live in the lymph vessels and are spread by mosquitoes; years of blockage can swell the legs into <b>elephantiasis</b>. <b>Ringworm</b> is not a worm at all but a fungus that makes dry, scaly, itchy patches on the skin.'
			],
			changes: ['− lungs', '+ a table of four more diseases'],
			metrics: { pathogen: 'protozoa, worms, fungi', spread: 'many routes' },
			scene: { entities: others() }
		},
		{
			short: 'Block the route',
			chapter: 'insight',
			title: 'The route tells you the cure',
			body: [
				'Line the diseases up by <b>how they travel</b> and a pattern appears. Prevention means cutting that route: safe water and toilets for gut diseases, covered coughs for airborne ones, nets and no standing water for mosquito-borne ones.',
				'This is why public health often saves more lives than hospitals: one clean water supply or one drained pond protects thousands of people at once.'
			],
			changes: ['− disease table', '+ a table: route, examples, what stops it'],
			metrics: { pathogen: 'many', spread: 'four main routes' },
			scene: { entities: routes() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li><b>Malaria</b>: <i>Plasmodium</i>, spread by the female <i>Anopheles</i>. Sporozoites → <b>liver</b> → <b>red blood cells</b> → gametocytes → mosquito gut → salivary glands.</li><li>Red cells burst together and release <b>haemozoin</b>: fever in waves (about 48 h for <i>P. vivax</i>).</li><li><b>Dengue</b> and chikungunya: viruses spread by day-biting <i>Aedes</i>.</li><li><b>Typhoid</b>: <i>Salmonella typhi</i>, water and food, <b>Widal test</b>. <b>Pneumonia</b>: alveoli. <b>Common cold</b>: rhinoviruses, nose and throat.</li><li>Amoebiasis, ascariasis (water, food, soil); filariasis (mosquitoes, elephantiasis); ringworm (a fungus).</li></ul>',
				'So what: a cooler emptied once a week is one of the best defences against dengue.'
			],
			callout: {
				kind: 'next',
				text: 'Next: the body’s first responders, and whether a fever helps you.'
			},
			changes: ['− table', '+ the full malaria cycle'],
			metrics: { pathogen: 'many', spread: 'four main routes' },
			scene: { entities: cycle(-1) }
		}
	],
	quiz: [
		{
			kind: 'number',
			question:
				'A person with P. vivax malaria has a fever spike at 6 am on Monday. About how many hours until the next spike?',
			answer: 48,
			tolerance: 4,
			unit: 'hours',
			explain:
				'The blood stage of P. vivax takes about 48 hours, so the red cells burst together again about two days later, on Wednesday morning.'
		},
		{
			kind: 'choice',
			question:
				'A town clears old tyres and empties its water coolers every week. Which disease is this mainly aimed at?',
			choices: [
				{ text: 'Typhoid' },
				{ text: 'Dengue', correct: true },
				{ text: 'Ringworm' },
				{ text: 'Ascariasis' }
			],
			explain:
				'Aedes mosquitoes, which spread dengue, lay their eggs in small pools of water held in containers like these.'
		},
		{
			kind: 'choice',
			question: 'A friend says ringworm is caught from worms in the soil. What is it really?',
			choices: [
				{ text: 'A roundworm living under the skin' },
				{ text: 'A virus spread by mosquitoes' },
				{ text: 'A fungal skin infection, spread by shared towels and combs', correct: true }
			],
			explain:
				'Ringworm is caused by fungi such as Trichophyton; the name only describes the ring-shaped patch.'
		},
		{
			kind: 'choice',
			question: 'Why does malaria fever rise and fall instead of staying high?',
			choices: [
				{
					text: 'Infected red blood cells burst at about the same time, then the parasites hide in new cells',
					correct: true
				},
				{ text: 'The mosquito bites again every two days' },
				{ text: 'The liver releases the parasites only at night' }
			],
			explain:
				'The blood-stage parasites keep in step, so their bursting, and the fever it triggers, repeats on a cycle.'
		}
	]
};

export default lesson;
