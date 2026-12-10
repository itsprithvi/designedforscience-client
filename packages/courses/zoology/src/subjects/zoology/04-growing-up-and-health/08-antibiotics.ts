import type { Entity, Tone } from '@dfs/engine';
import { microbe } from '@dfs/kit-bio-2d';
import { circle, polygon, segment, table, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Course map: curriculum/zoology/README.md, module 04, `antibiotics`.
 * Built here from generic shapes: Fleming’s culture plate, the crowd of
 * bacteria (normal and resistant) and the bacteria-and-virus opener.
 * The bacterium and virus close-ups are the kit’s microbe entity.
 * Facts: NCERT Class 12 ch. 8 (Microbes in human welfare: Fleming noticed
 * Penicillium inhibiting Staphylococcus, 1928; Chain and Florey established
 * penicillin as an antibiotic; Nobel Prize 1945; antibiotics from microbes);
 * Campbell ch. 27: penicillin blocks bacterial cell-wall synthesis, and
 * tetracyclines and streptomycin bind bacterial (70S) ribosomes, which
 * differ from human ribosomes; viruses have neither a wall nor their own
 * ribosomes. Streptomycin comes from the soil bacterium Streptomyces
 * griseus. Resistance arises by chance mutation or gene transfer and is
 * selected by antibiotic use. Under good conditions E. coli can divide
 * about every 20 minutes. WHO lists antimicrobial resistance among the top
 * global public health threats.
 */

type Entities = Record<string, Entity>;
const T = (x: number, y: number, s: string, size = 16, o: Record<string, unknown> = {}) =>
	text(x, y, s, { size, ...o });
function oval(cx: number, cy: number, rx: number, ry: number, n = 32): number[] {
	const out: number[] = [];
	for (let i = 0; i < n; i++) {
		const a = (i / n) * Math.PI * 2;
		out.push(
			Math.round((cx + rx * Math.cos(a)) * 10) / 10,
			Math.round((cy + ry * Math.sin(a)) * 10) / 10
		);
	}
	return out;
}

const NORMAL: Tone = 'result';
const RESIST: Tone = 'given';

// ── Step 1: flu, and a request ──────────────────────────────────────────────
function opener(): Entities {
	return {
		b: microbe(220, 180, 'bacillus', { s: 0.6 }),
		bL: T(220, 270, 'bacteria: strep throat, typhoid, TB', 16, { tone: NORMAL }),
		v: microbe(590, 180, 'virus', { s: 0.7 }),
		vL: T(590, 270, 'viruses: colds, flu', 16, { tone: 'unknown' }),
		q1: T(220, 330, 'antibiotics work', 17, { tone: 'result' }),
		q2: T(590, 330, 'antibiotics: ?', 17, { tone: 'unknown' }),
		h: T(400, 60, '“Doctor, can I have antibiotics for my flu?”', 19),
		n: T(400, 400, 'Not to scale: a virus is far smaller than a bacterium', 15, {
			tone: 'muted',
			bold: false
		})
	};
}

// ── Step 2: Fleming’s plate ─────────────────────────────────────────────────
function plate(): Entities {
	const out: Entities = {
		dish: circle(280, 225, 160, { tone: 'muted' }),
		mould: polygon([230, 170, 255, 150, 290, 158, 305, 185, 295, 215, 260, 225, 235, 210], {
			tone: 'teal',
			fill: 0.5,
			width: 2
		}),
		zone: circle(268, 188, 82, { tone: 'teal', dashed: true }),
		mL: T(560, 120, 'mould (Penicillium)', 16, { tone: 'teal', anchor: 'start' }),
		mK: segment(555, 120, 300, 170, { width: 1.2, tone: 'muted' }),
		zL: T(560, 200, 'clear ring: no bacteria', 16, { tone: 'teal', anchor: 'start' }),
		zK: segment(555, 200, 350, 200, { width: 1.2, tone: 'muted' }),
		cL: T(560, 290, 'colonies of bacteria', 16, { tone: NORMAL, anchor: 'start' }),
		cK: segment(555, 290, 380, 300, { width: 1.2, tone: 'muted' }),
		h: T(400, 410, 'London, 1928: a plate left out during a holiday', 16, { bold: false })
	};
	const spots: [number, number][] = [
		[160, 300],
		[200, 330],
		[250, 350],
		[300, 340],
		[350, 320],
		[380, 300],
		[400, 250],
		[395, 200],
		[150, 250],
		[140, 200],
		[180, 130],
		[320, 300],
		[230, 300],
		[280, 290],
		[330, 370],
		[200, 358]
	];
	spots.forEach(([x, y], i) => {
		out[`c${i}`] = circle(x, y, 9, { tone: NORMAL, filled: true });
	});
	return out;
}

// ── Step 3: where antibiotics come from ─────────────────────────────────────
function sources(): Entities {
	return {
		t: table(
			40,
			70,
			[
				['Antibiotic', 'Made by', 'Used against'],
				['Penicillin', 'a mould, Penicillium', 'many bacterial infections'],
				['Streptomycin', 'soil bacteria, Streptomyces', 'tuberculosis (TB)']
			],
			{ colW: [170, 270, 280], rowH: 54, size: 16 }
		),
		f: microbe(400, 320, 'fungus', { s: 0.45 }),
		fL: T(560, 320, 'a mould, like Penicillium', 15, {
			anchor: 'start',
			bold: false,
			tone: 'muted'
		})
	};
}

// ── Steps 4 and 5: targets in a bacterium ───────────────────────────────────
function target(part: 'wall' | 'ribosomes'): Entities {
	return {
		b: microbe(400, 190, 'bacillus', {
			s: 1,
			highlight: part,
			labels: [part],
			names: part === 'wall' ? { wall: 'cell wall' } : { ribosomes: 'ribosomes (bacterial shape)' }
		}),
		n1: T(
			400,
			340,
			part === 'wall'
				? 'Penicillin stops new wall being built: the growing cell bursts'
				: 'Some antibiotics jam bacterial ribosomes: no new proteins',
			16,
			{ tone: 'accent' }
		),
		n2: T(
			400,
			375,
			part === 'wall'
				? 'Your cells have no wall to attack'
				: 'Your ribosomes have a different shape',
			16,
			{ tone: 'blue' }
		)
	};
}

// ── Step 6: nothing to hit in a virus ───────────────────────────────────────
function virusTarget(): Entities {
	return {
		v: microbe(210, 200, 'virus', { s: 0.9 }),
		vL: T(210, 330, 'a virus: genetic material', 16, { tone: 'unknown' }),
		vL2: T(210, 355, 'inside a protein coat', 16, { tone: 'unknown', bold: false }),
		t: table(
			400,
			110,
			[
				['Target', 'Virus has it?'],
				['cell wall', 'no'],
				['own ribosomes', 'no'],
				['own way to grow', 'no: uses your cells']
			],
			{ colW: [170, 210], rowH: 46, size: 16 }
		),
		n: T(400, 400, 'An antibiotic has nothing in a virus to hit', 17, { tone: 'error' })
	};
}

// ── Steps 7–9: a crowd of bacteria ──────────────────────────────────────────
const RESISTANT = new Set([5, 18, 27]);
function crowd(stage: 0 | 1 | 2): Entities {
	const out: Entities = {};
	for (let i = 0; i < 32; i++) {
		const r = Math.floor(i / 8);
		const c = i % 8;
		const x = 120 + c * 80 + (r % 2) * 20;
		const y = 110 + r * 62;
		const res = RESISTANT.has(i);
		const pts = oval(x, y, 24, 11, 16);
		if (stage === 2 || res) out[`b${i}`] = polygon(pts, { tone: RESIST, fill: 0.6, width: 1.8 });
		else if (stage === 1)
			out[`b${i}`] = polygon(pts, { tone: 'muted', fill: 0, width: 1.2, dashed: true });
		else out[`b${i}`] = polygon(pts, { tone: NORMAL, fill: 0.5, width: 1.8 });
	}
	const head = [
		'Before: a few happen to be resistant',
		'Antibiotic: the others die; the resistant survive',
		'Later: the survivors have multiplied'
	][stage]!;
	out.h = T(400, 50, head, 18, { tone: stage === 1 ? 'error' : 'ink' });
	out.k1 = circle(250, 380, 10, { tone: NORMAL, filled: true });
	out.k1L = T(268, 385, 'killed by the antibiotic', 15, { anchor: 'start' });
	out.k2 = circle(250, 412, 10, { tone: RESIST, filled: true });
	out.k2L = T(268, 417, 'resistant', 15, { anchor: 'start' });
	return out;
}

// ── Step 10: what you can do ────────────────────────────────────────────────
function doThis(): Entities {
	return {
		t: table(
			60,
			60,
			[
				['Do', 'Do not'],
				['Take antibiotics only when prescribed', 'Ask for them for a cold or flu'],
				['Take them exactly as the doctor says', 'Share them or use old leftovers'],
				['Keep up with vaccines', 'Buy them without a prescription'],
				['Wash hands, prepare food safely', 'Give them to animals without a vet']
			],
			{ colW: [340, 340], rowH: 54, size: 16 }
		),
		n: T(400, 370, 'Fewer infections means fewer antibiotics needed', 17, { tone: 'result' })
	};
}

const lesson: LessonInput = {
	id: 'antibiotics',
	title: 'Antibiotics, and why they can’t cure a cold',
	summary:
		'Why won’t a good doctor give antibiotics for the flu? Find out what antibiotics attack in a bacterium, why a virus has none of it, how Fleming found penicillin, and how misuse breeds resistant bacteria.',
	level: 'beginner',
	minutes: 9,
	version: 1,
	requires: ['germs'],
	metrics: [
		{ key: 'target', label: 'Target' },
		{ key: 'works', label: 'Works on' }
	],
	goals: [
		{ text: 'Describe how penicillin was discovered', step: 2 },
		{ text: 'Explain how antibiotics harm bacteria but not our cells', step: 5 },
		{ text: 'Explain why antibiotics do nothing to viruses', step: 6 },
		{ text: 'Explain how antibiotic resistance spreads', step: 9 },
		{ text: 'Use antibiotics responsibly', step: 10 }
	],
	steps: [
		{
			short: 'Flu',
			chapter: 'problem',
			title: 'A reasonable request?',
			body: [
				'You have a fever, a sore throat and aching muscles: the flu. You ask the doctor for antibiotics to get better faster. A good doctor says no.',
				'Antibiotics have saved millions of lives. <b>So why would a doctor refuse them, and what makes them useless against flu?</b>'
			],
			changes: ['+ a bacterium and a virus', '+ the question'],
			metrics: { target: '?', works: '?' },
			scene: { entities: opener() }
		},
		{
			short: 'Fleming',
			chapter: 'prove',
			title: 'How we know: a mouldy plate',
			body: [
				'In 1928 Alexander Fleming came back from a holiday to find a mould growing on a dish of <i>Staphylococcus</i> bacteria. Around the mould was a clear ring where the bacteria had died.',
				'The mould, <i>Penicillium</i>, was making something that killed bacteria. Fleming called it <b>penicillin</b>. In the 1940s Howard Florey, Ernst Chain and their team found how to make it in large amounts.'
			],
			changes: ['− bacterium and virus', '+ Fleming’s plate: mould, clear ring, colonies'],
			metrics: { target: '?', works: 'bacteria' },
			scene: { entities: plate() }
		},
		{
			short: 'What they are',
			chapter: 'explore',
			title: 'Medicines borrowed from microbes',
			body: [
				'An <b>antibiotic</b> is a medicine that kills bacteria or stops them multiplying (<i>anti</i> = against, <i>bios</i> = life). Many were first found in moulds and soil bacteria, which make them to fight off competing bacteria.',
				'Streptomycin, from soil bacteria, was the first antibiotic that worked against tuberculosis (TB).'
			],
			changes: ['− plate', '+ table: two antibiotics and where they come from', '+ a mould'],
			metrics: { target: '?', works: 'bacteria' },
			scene: { entities: sources() }
		},
		{
			short: 'The wall',
			chapter: 'insight',
			title: 'Target one: the bacterial wall',
			body: [
				'A good medicine must harm the germ and not you. Bacteria have something your cells lack: a tough <b>cell wall</b> outside the membrane.',
				'Penicillin stops bacteria building new wall as they grow. The weakened cell takes in water and bursts. Your cells have no wall, so penicillin leaves them alone.'
			],
			changes: ['− table', '+ a bacterium with its wall highlighted'],
			metrics: { target: 'cell wall', works: 'bacteria' },
			scene: { entities: target('wall') }
		},
		{
			short: 'Ribosomes',
			chapter: 'insight',
			title: 'Target two: bacterial ribosomes',
			body: [
				'Every cell builds its proteins on tiny machines called <b>ribosomes</b>. Bacterial ribosomes have a different shape from yours.',
				'Some antibiotics, such as streptomycin and the tetracyclines, fit bacterial ribosomes and jam them. Without new proteins the bacteria cannot grow or multiply. Your own ribosomes, a different shape, are not targeted.'
			],
			changes: ['~ highlight moves from the wall to the ribosomes'],
			metrics: { target: 'ribosomes', works: 'bacteria' },
			scene: { entities: target('ribosomes') }
		},
		{
			short: 'Viruses',
			chapter: 'insight',
			title: 'Nothing to hit in a virus',
			body: [
				'A virus has no cell wall and no ribosomes of its own. It is genetic material in a protein coat, and it multiplies by taking over your cells’ machinery. <b>An antibiotic has nothing in it to attack.</b>',
				'Colds and flu are caused by viruses. Your immune system usually clears a cold within about a week to ten days, antibiotics or not. A few viruses can be treated with <b>antiviral</b> drugs, which work in different ways.'
			],
			callout: {
				kind: 'warn',
				text: 'Antibiotics do not kill viruses. Taking them for a cold or flu does not help, can cause side effects, and helps resistant bacteria spread.'
			},
			changes: ['− bacterium', '+ a virus', '+ table: none of the targets'],
			metrics: { target: 'none', works: 'not on viruses' },
			scene: { entities: virusTarget() }
		},
		{
			short: 'A few survive',
			chapter: 'explore',
			title: 'A few are different',
			body: [
				'A population of bacteria is huge, and by chance a few may carry a change in their DNA that lets them survive an antibiotic. Bacteria can also pass such genes to each other.',
				'With no antibiotic around, these few have no special advantage.'
			],
			changes: ['− virus', '+ a crowd of bacteria, three of them resistant'],
			metrics: { target: '?', works: 'most of them' },
			scene: { entities: crowd(0) }
		},
		{
			short: 'Selection',
			chapter: 'explore',
			title: 'The antibiotic picks the winners',
			body: [
				'Now add an antibiotic. The ordinary bacteria die. The resistant few survive, and now they have the space and food to themselves.',
				'The antibiotic did not create the resistance. It removed the competition, so the resistant ones are the ones left.'
			],
			changes: ['~ ordinary bacteria die', '~ resistant ones remain'],
			metrics: { target: 'the ordinary ones', works: 'not on resistant ones' },
			scene: { entities: crowd(1) }
		},
		{
			short: 'Superbugs',
			chapter: 'insight',
			title: 'Resistance takes over',
			body: [
				'In good conditions some bacteria can divide every 20 minutes or so. The survivors soon rebuild the population, and now nearly all of it is <b>resistant</b>. The same antibiotic no longer works.',
				'Bacteria resistant to many antibiotics are called <b>superbugs</b>. The World Health Organization (WHO) counts this among the biggest threats to global health.'
			],
			callout: {
				kind: 'warn',
				text: 'It is the bacteria that become resistant, not your body. Resistant bacteria can then spread to other people.'
			},
			changes: ['~ the resistant survivors multiply and fill the space'],
			metrics: { target: 'none left', works: 'no longer' },
			scene: { entities: crowd(2) }
		},
		{
			short: 'What to do',
			chapter: 'technique',
			title: 'Keeping antibiotics working',
			body: [
				'Every unnecessary course gives resistant bacteria a chance. Take antibiotics only when a doctor prescribes them, and exactly as the doctor says. Never share them or save leftovers for next time.',
				'Preventing infections cuts the need for antibiotics: vaccines, clean water, hand-washing and safe food all help.'
			],
			changes: ['− bacteria', '+ table: do and do not'],
			metrics: { target: 'bacteria only', works: 'when used well' },
			scene: { entities: doThis() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>An <b>antibiotic</b> kills bacteria or stops them multiplying; many come from moulds and soil bacteria.</li><li>Fleming noticed <b>penicillin</b> in 1928 from the mould <i>Penicillium</i>.</li><li>Antibiotics hit what bacteria have and we lack, or have in a different shape: the <b>cell wall</b>, bacterial <b>ribosomes</b>.</li><li>Viruses have neither, so antibiotics cannot treat colds or flu.</li><li>Misuse lets <b>resistant</b> bacteria take over; take antibiotics only as prescribed.</li></ul>',
				'So what: when the doctor says “it’s viral, rest and drink fluids”, that is good medicine, not a refusal to help.'
			],
			callout: {
				kind: 'next',
				text: 'You will see resistance again as evolution you can watch, in the Evolution module.'
			},
			changes: ['− table', '+ the bacterium and the virus, answered'],
			metrics: { target: 'wall, ribosomes', works: 'bacteria, not viruses' },
			scene: {
				entities: {
					...opener(),
					q2: T(590, 330, 'antibiotics do nothing', 17, { tone: 'error' })
				}
			}
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'Why can’t antibiotics cure the flu?',
			choices: [
				{ text: 'The flu virus hides in the stomach where antibiotics cannot reach' },
				{ text: 'Flu is too mild for antibiotics' },
				{
					text: 'The flu virus has no cell wall or ribosomes of its own for an antibiotic to attack',
					correct: true
				}
			],
			explain:
				'Antibiotics target bacterial structures; a virus uses your cells’ machinery, so there is nothing for them to hit.'
		},
		{
			kind: 'choice',
			question: 'When doctors talk about antibiotic resistance, what becomes resistant?',
			choices: [
				{ text: 'The bacteria', correct: true },
				{ text: 'The patient’s body' },
				{ text: 'The patient’s immune system' }
			],
			explain:
				'Resistant bacteria survive the drug and multiply; they can then infect anyone, not only the person who took it.'
		},
		{
			kind: 'choice',
			question: 'Penicillin kills bacteria but not your own cells. Why?',
			choices: [
				{ text: 'Your cells are too big for penicillin to enter' },
				{
					text: 'It stops bacteria building their cell walls, and your cells have no wall',
					correct: true
				},
				{ text: 'Your immune system shields your cells from it' }
			],
			explain:
				'Penicillin targets the wall-building of growing bacteria; human cells have only a membrane.'
		},
		{
			kind: 'choice',
			question:
				'A friend offers you leftover antibiotics for your sore throat. What is the best response?',
			choices: [
				{ text: 'Take them; antibiotics help any sore throat' },
				{ text: 'Take half, to be careful' },
				{ text: 'Keep them for the next time you feel ill' },
				{ text: 'Decline, and see a doctor if it does not get better', correct: true }
			],
			explain:
				'Many sore throats are viral, and antibiotics should be taken only when prescribed for you, exactly as directed.'
		}
	]
};

export default lesson;
