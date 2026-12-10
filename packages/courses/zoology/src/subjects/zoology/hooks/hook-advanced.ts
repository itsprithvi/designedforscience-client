import type { Entity, Tone } from '@dfs/engine';
import { card, circle, group, polygon, rect, segment, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/zoology/hooks/README.md, `hook-advanced`.
 * Facts (NCERT Class 12 "Principles of inheritance and variation"; Campbell
 * Biology, heterozygote advantage): sickle-cell anaemia is autosomal
 * recessive; one base change in the β-globin gene (GAG → GUG in the mRNA)
 * puts valine in place of glutamic acid at the sixth position of the
 * β-globin chain. One copy (sickle-cell trait) usually causes no illness and
 * gives substantial protection against severe falciparum malaria; two
 * copies cause sickle-cell disease. The allele is common where malaria is
 * (or was) common: parts of sub-Saharan Africa, the Middle East and India,
 * including communities in central India.
 *
 * The slider uses the textbook equilibrium for heterozygote advantage,
 * q = s / (s + t), with fitnesses AA = 1 − s (malaria), AS = 1, SS = 1 − t.
 * t = 0.8 stands for the heavy early loss from sickle-cell disease without
 * modern treatment; s (0–15 %) is the malaria "intensity". Genotypes are
 * Hardy–Weinberg proportions p², 2pq, q². ILLUSTRATIVE only: real
 * populations also depend on history, migration and medicine.
 * The survival bars in step 3 are illustrative too.
 */

type Entities = Record<string, Entity>;

// ---- Model -----------------------------------------------------------------------

const T_SS = 0.8;
const alleleQ = (sPct: number) => sPct / 100 / (sPct / 100 + T_SS);

function babies(sPct: number) {
	const q = alleleQ(sPct);
	const p = 1 - q;
	const ss = Math.round(100 * q * q);
	const as = Math.round(100 * 2 * p * q);
	return { q, ss, as, aa: 100 - ss - as };
}

const metricsAt = (sPct: number) => {
	const b = babies(sPct);
	return {
		malaria: sPct === 0 ? 'none' : `${sPct} % extra loss`,
		allele: `${Math.round(b.q * 100)} %`,
		carriers: `${b.as} in 100`
	};
};

// ---- Red blood cells --------------------------------------------------------------

function discCell(id: string, x: number, y: number, r = 34): Entities {
	return {
		[id]: circle(x, y, r, { tone: 'error', filled: true }),
		[`${id}c`]: circle(x, y, r * 0.42, { tone: 'error', dashed: true })
	};
}

/**
 * A sickle (crescent): a disc of radius r with an overlapping disc (radius
 * 0.95 r, centre 0.35 r to the right) cut away, then turned by `tilt`.
 */
function sickleCell(id: string, x: number, y: number, r = 40, tilt = -0.4): Entities {
	const d = 0.35 * r;
	const r2 = 0.95 * r;
	const ix = (d * d + r * r - r2 * r2) / (2 * d);
	const alpha = Math.acos(ix / r);
	const beta = Math.atan2(Math.sqrt(r * r - ix * ix), ix - d);
	const local: [number, number][] = [];
	const n = 18;
	for (let i = 0; i <= n; i++) {
		const a = alpha + ((2 * Math.PI - 2 * alpha) * i) / n;
		local.push([r * Math.cos(a), r * Math.sin(a)]);
	}
	for (let i = 0; i <= n; i++) {
		const a = 2 * Math.PI - beta - ((2 * Math.PI - 2 * beta) * i) / n;
		local.push([d + r2 * Math.cos(a), r2 * Math.sin(a)]);
	}
	const pts = local.flatMap(([lx, ly]) => [
		Number((x + lx * Math.cos(tilt) - ly * Math.sin(tilt)).toFixed(1)),
		Number((y + lx * Math.sin(tilt) + ly * Math.cos(tilt)).toFixed(1))
	]);
	return { [id]: polygon(pts, { tone: 'error', fill: 0.35, width: 2 }) };
}

// ---- Scenes ------------------------------------------------------------------------

function puzzleScene(): Entities {
	return {
		...discCell('rbc1', 110, 130),
		...discCell('rbc2', 190, 175, 30),
		rbcL: text(150, 240, 'usual red cells', { size: 16 }),
		...sickleCell('sc1', 330, 140),
		...sickleCell('sc2', 400, 190, 34, 0.9),
		scL: text(360, 240, 'sickled red cells', { size: 16, tone: 'error' }),
		common: text(610, 110, 'Common:', { size: 18, tone: 'accent' }),
		common2: text(610, 140, 'parts of Africa, central India', { size: 17, bold: false }),
		rare: text(610, 190, 'Rare:', { size: 18, tone: 'muted' }),
		rare2: text(610, 220, 'most of Europe', { size: 17, bold: false }),
		q1: text(400, 320, 'If it causes disease, why is it still common?', {
			size: 22,
			tone: 'unknown'
		}),
		q2: text(400, 375, '?', { size: 44, tone: 'unknown' })
	};
}

/** Children of two carriers (AS × AS), drawn as a 2 × 2 grid. */
function crossScene(): Entities {
	const X = 120;
	const Y = 120;
	const C = 80;
	const out: Entities = {
		momL: text(X + C, Y - 60, 'parent: A S', { size: 17 }),
		dadL: text(X - 60, Y + C, 'parent:', { size: 17 }),
		dadL2: text(X - 60, Y + C + 22, 'A S', { size: 17 })
	};
	const g = ['A', 'S'];
	g.forEach((a, k) => {
		out[`top${k}`] = text(X + C / 2 + k * C, Y - 22, a, { size: 20, tone: 'error' });
		out[`side${k}`] = text(X - 20, Y + C / 2 + k * C, a, { size: 20, tone: 'blue' });
	});
	const tones: Record<string, Tone> = { AA: 'muted', AS: 'given', SS: 'error' };
	g.forEach((b, r) =>
		g.forEach((a, k) => {
			const gt = [a, b].sort().join('');
			out[`c${r}${k}`] = rect(X + k * C, Y + r * C, C, C, {
				tone: tones[gt]!,
				fill: 0.22,
				width: 1.8
			});
			out[`ct${r}${k}`] = text(X + C / 2 + k * C, Y + C / 2 + r * C, gt, { size: 22 });
		})
	);
	Object.assign(out, {
		kAA: text(560, 110, 'AA: usual haemoglobin', { size: 17 }),
		kAA2: text(560, 134, 'healthy, no malaria protection', { size: 15, bold: false }),
		kAS: text(560, 190, 'AS: carrier (sickle-cell trait)', { size: 17, tone: 'given' }),
		kAS2: text(560, 214, 'usually healthy', { size: 15, bold: false }),
		kSS: text(560, 270, 'SS: sickle-cell disease', { size: 17, tone: 'error' }),
		kSS2: text(560, 294, 'cells sickle, block vessels, break', { size: 15, bold: false }),
		ratio: text(200, 340, '1 AA : 2 AS : 1 SS', { size: 20 }),
		...sickleCell('sc1', 700, 380, 26)
	});
	return out;
}

/** Relative chance of surviving to have children: illustrative. */
function survivalScene(malaria: boolean): Entities {
	const vals: [string, number, Tone][] = [
		['AA', malaria ? 0.85 : 1, 'muted'],
		['AS', 1, 'given'],
		['SS', 0.2, 'error']
	];
	const BASE = 360;
	const H = 220;
	const out: Entities = {
		axis: segment(90, BASE, 520, BASE, { tone: 'ink', width: 2 }),
		yL: text(300, 60, 'chance of surviving to have children', { size: 16 }),
		yL2: text(300, 82, '(a model, without modern treatment)', {
			size: 14,
			tone: 'muted',
			bold: false
		})
	};
	vals.forEach(([g, v, tone], i) => {
		const x = 130 + i * 135;
		out[`bar${g}`] = rect(x, BASE - v * H, 90, v * H, { tone, fill: 0.45, width: 2 });
		out[`barL${g}`] = text(x + 45, BASE + 24, g, { size: 20 });
		out[`barV${g}`] = text(x + 45, BASE - v * H - 18, `${Math.round(v * 100)} %`, {
			size: 16,
			tone
		});
	});
	Object.assign(out, {
		m1: text(660, 140, malaria ? 'Malaria common' : 'No malaria', {
			size: 22,
			tone: malaria ? 'accent' : 'result'
		}),
		m2: text(660, 200, malaria ? 'AA children die' : 'only SS is', { size: 17, bold: false }),
		m3: text(660, 225, malaria ? 'of malaria more often' : 'at a disadvantage', {
			size: 17,
			bold: false
		}),
		m4: text(660, 290, malaria ? 'carriers do best' : 'S slowly disappears', {
			size: 19,
			tone: malaria ? 'given' : 'muted'
		})
	});
	return out;
}

const DOT_TONE: Record<'aa' | 'as' | 'ss', Tone> = { aa: 'muted', as: 'given', ss: 'error' };

function equilibriumScene(sPct: number): Entities {
	const b = babies(sPct);
	const out: Entities = {
		title: text(220, 50, '100 babies, once things settle', { size: 18 })
	};
	// 10 × 10 dots: SS first, then AS, then AA.
	for (let i = 0; i < 100; i++) {
		const kind = i < b.ss ? 'ss' : i < b.ss + b.as ? 'as' : 'aa';
		out[`d${i}`] = circle(85 + (i % 10) * 30, 95 + Math.floor(i / 10) * 30, 11, {
			tone: DOT_TONE[kind],
			filled: kind !== 'aa'
		});
	}
	Object.assign(out, {
		kAA: text(620, 110, `AA: ${b.aa}`, { size: 20, tone: 'muted' }),
		kAS: text(620, 150, `AS carriers: ${b.as}`, { size: 20, tone: 'given' }),
		kSS: text(620, 190, `SS: ${b.ss}`, { size: 20, tone: 'error' }),
		alleleBar: rect(490, 260, 260, 30, { tone: 'muted', fill: 0.08, width: 1.6 }),
		alleleFill: rect(490, 260, Math.max(0.5, 260 * b.q), 30, {
			tone: 'error',
			fill: 0.45,
			width: 0
		}),
		alleleL: text(620, 240, `S allele: ${Math.round(b.q * 100)} % of copies`, { size: 17 }),
		model: text(620, 330, 'an illustrative model', { size: 14, tone: 'muted', bold: false })
	});
	return out;
}

function balanceScene(): Entities {
	return {
		aa: card(150, 150, 'AA', { w: 200, h: 70, size: 24, tone: 'muted' }),
		aaL: text(150, 215, 'more severe malaria', { size: 16, bold: false }),
		as: card(400, 150, 'AS', { w: 200, h: 70, size: 24, tone: 'given' }),
		asL: text(400, 215, 'protected, usually healthy', { size: 16, bold: false }),
		ss: card(650, 150, 'SS', { w: 200, h: 70, size: 24, tone: 'error' }),
		ssL: text(650, 215, 'sickle-cell disease', { size: 16, bold: false }),
		pushA: segment(250, 300, 330, 300, { arrow: 'end', tone: 'accent', width: 3 }),
		pushS: segment(550, 300, 470, 300, { arrow: 'end', tone: 'accent', width: 3 }),
		balL: text(400, 300, 'balance', { size: 18, tone: 'accent' }),
		left: text(150, 300, 'malaria removes A', { size: 16, tone: 'muted' }),
		right: text(650, 300, 'disease removes S', { size: 16, tone: 'error' }),
		name: text(400, 380, 'heterozygote advantage', { size: 22, tone: 'result' })
	};
}

// ---- Recap: module cards ---------------------------------------------------------

function moduleCard(
	id: string,
	cx: number,
	top: number,
	tone: Tone,
	num: string,
	title: string[],
	hook: string[]
): Entities {
	const w = 220;
	const h = 180;
	const out: Entities = {
		[`${id}box`]: group(cx, top + h / 2, w, h, { style: 'box', tone, filled: true }),
		[`${id}band`]: polygon(
			[cx - w / 2, top, cx + w / 2, top, cx + w / 2, top + 38, cx - w / 2, top + 38],
			{ tone, fill: 0.6, width: 0 }
		),
		[`${id}num`]: text(cx, top + 19, num, { size: 20 })
	};
	title.forEach((t, i) => {
		out[`${id}t${i}`] = text(cx, top + 62 + i * 22, t, { size: 16 });
	});
	const hy = top + 62 + title.length * 22 + 14;
	hook.forEach((t, i) => {
		out[`${id}h${i}`] = text(cx, hy + i * 21, t, { size: 15, bold: false });
	});
	return out;
}

const recapScene = (): Entities => ({
	...moduleCard(
		'm10',
		150,
		120,
		'unknown',
		'10',
		['Human genetics', 'and health'],
		['traits in', 'families']
	),
	...moduleCard('m11', 400, 120, 'result', '11', ['Evolution'], ['how it works,', 'how we know']),
	...moduleCard(
		'm12',
		650,
		120,
		'teal',
		'12',
		['Animals in', 'the wild'],
		['behaviour,', 'populations,', 'conservation']
	)
});

// ---- Lesson ----------------------------------------------------------------------

const UNKNOWN = { malaria: '?', allele: '?', carriers: '?' };

const hook: LessonInput = {
	id: 'hook-advanced',
	title: 'The gene that harms and protects',
	summary:
		'A gene variant that causes a serious blood disease is common in parts of Africa and India. Why has evolution not removed it?',
	level: 'advanced',
	minutes: 3,
	requires: [],
	version: 1,
	goals: [],
	metrics: [
		{ key: 'malaria', label: 'Malaria' },
		{ key: 'allele', label: 'S allele' },
		{ key: 'carriers', label: 'Carriers' }
	],
	steps: [
		{
			short: 'The puzzle',
			chapter: 'problem',
			title: 'A harmful gene that will not go away',
			body: [
				'One version of the haemoglobin gene makes red blood cells curl into stiff sickle shapes. A person with two copies has <b>sickle-cell disease</b>: pain, anaemia and, without treatment, often an early death.',
				'Yet in parts of Africa and in some communities of central India, as many as one person in five or more carries it. In most of Europe it is rare. You might expect natural selection to weed out harmful genes. <b>Why hasn’t it?</b>'
			],
			changes: ['+ red cells', '+ sickled cells', '+ question'],
			metrics: UNKNOWN,
			scene: { entities: puzzleScene() }
		},
		{
			short: 'One copy, two copies',
			chapter: 'insight',
			title: 'One letter, two doses',
			body: [
				'The variant differs by a single DNA letter. It swaps one amino acid in haemoglobin (valine in place of glutamic acid). Call the usual allele <b>A</b> and the sickle allele <b>S</b>.',
				'With <b>two copies (SS)</b>, haemoglobin clumps into fibres when oxygen is low, and the cells sickle. With <b>one copy (AS)</b>, a person is a carrier and is usually healthy. Two carriers have, on average, one child in four with SS.'
			],
			changes: ['− cells', '+ cross of two carriers', '+ key'],
			metrics: UNKNOWN,
			scene: { entities: crossScene() }
		},
		{
			short: 'Add malaria',
			chapter: 'explore',
			title: 'Where malaria is common',
			body: [
				'Now add the parasite that causes the most dangerous malaria, <i>Plasmodium falciparum</i>. Carriers are <b>much less likely to get severe malaria</b>: partly because infected red cells with sickle haemoglobin are cleared quickly and the parasite grows poorly in them.',
				'Switch malaria on. AA children now die of malaria more often, while AS children survive both threats best.'
			],
			changes: ['− cross', '+ survival bars', '+ toggle'],
			metrics: UNKNOWN,
			interact: {
				kind: 'toggle',
				key: 'malaria',
				label: 'Malaria',
				value: 'none',
				options: [
					{ value: 'none', label: 'None' },
					{ value: 'common', label: 'Common' }
				]
			},
			scene: { entities: survivalScene(false) },
			live: (v) => ({ scene: { entities: survivalScene(String(v.malaria) === 'common') } })
		},
		{
			short: 'Find the balance',
			chapter: 'explore',
			title: 'How common does S become?',
			body: [
				'Drag the slider to make malaria more deadly for AA children. After many generations, the share of S settles where its two effects cancel out.',
				'With no malaria, S slowly fades away. The more intense the malaria, the higher it settles, and the more carriers (and SS children) are born. This is a model, but on real maps the allele is broadly most common where malaria has long been common.'
			],
			changes: ['− bars', '+ 100 babies', '+ allele bar', '+ slider'],
			metrics: metricsAt(0),
			interact: {
				kind: 'slider',
				controls: [
					{ key: 's', label: 'Extra malaria deaths of AA (%)', min: 0, max: 15, step: 1, value: 0 }
				]
			},
			scene: { entities: equilibriumScene(0) },
			live: (v) => {
				const s = Math.min(15, Math.max(0, Math.round(Number(v.s))));
				return { scene: { entities: equilibriumScene(s) }, metrics: metricsAt(s) };
			}
		},
		{
			short: 'Why it stays',
			chapter: 'insight',
			title: 'Selection keeps both alleles',
			body: [
				'Where malaria is common, malaria removes A alleles (in AA children) and sickle-cell disease removes S alleles (in SS children). Carriers, with one of each, do best. Selection holds both alleles in balance. This is called <b>heterozygote advantage</b>.',
				'Selection does not judge genes as good or bad. It favours whatever helps survival and reproduction <b>in that environment</b>.'
			],
			callout: {
				kind: 'warn',
				text: '"Evolution always removes harmful genes" is a trap. A gene can be harmful in one dose or one place and useful in another. Recessive alleles can also hide in carriers for many generations.'
			},
			changes: ['− dots', '+ three genotype cards', '+ balance arrows'],
			metrics: metricsAt(15),
			scene: { entities: balanceScene() }
		},
		{
			short: 'Your Advanced path',
			chapter: 'recap',
			title: 'What this layer will teach you',
			body: [
				'You just used Mendel’s ratios, allele frequencies and natural selection together. The Advanced layer teaches how traits pass through human families (10), how evolution works and how we know (11), and how animals behave, live in populations and can be saved (12).',
				'<b>Genes, environment and history together decide what is common in a population.</b>'
			],
			callout: {
				kind: 'next',
				text: 'Start with chromosomes and the karyotype: how geneticists count and check our 46.'
			},
			changes: ['− cards', '+ module cards'],
			metrics: metricsAt(15),
			scene: { entities: recapScene() }
		}
	],
	quiz: [
		{
			kind: 'choice',
			question:
				'Two people who each carry one sickle-cell allele (AS) plan a family. For each child, what is the chance of sickle-cell disease (SS)?',
			choices: [
				{ text: '1 in 2' },
				{ text: 'None, because neither parent is ill' },
				{ text: '1 in 4', correct: true },
				{ text: '3 in 4' }
			],
			explain:
				'Each parent passes on S half the time, so SS needs S from both: ½ × ½ = ¼ for every child.'
		},
		{
			kind: 'choice',
			question:
				'Malaria was wiped out of a region many generations ago. What would you expect to happen to the S allele there?',
			choices: [
				{
					text: 'It slowly becomes rarer, because carriers no longer have an advantage',
					correct: true
				},
				{ text: 'It becomes more common, because there is less disease overall' },
				{ text: 'It vanishes in one generation' },
				{ text: 'Nothing: allele frequencies never change' }
			],
			explain:
				'Without malaria only the cost of SS remains, so selection slowly lowers S; it fades over generations because it hides in healthy carriers.'
		},
		{
			kind: 'choice',
			question: 'Why is the sickle-cell allele common where malaria is common?',
			choices: [
				{ text: 'Malaria causes the mutation to happen more often' },
				{ text: 'People with two copies are fully protected from malaria' },
				{ text: 'Doctors there keep people with the disease alive' },
				{
					text: 'Carriers survive severe malaria better, so they pass the allele on more often',
					correct: true
				}
			],
			explain:
				'Selection favours AS carriers where malaria kills; mutations are random and do not arise because they would be useful.'
		}
	]
};

export default hook;
