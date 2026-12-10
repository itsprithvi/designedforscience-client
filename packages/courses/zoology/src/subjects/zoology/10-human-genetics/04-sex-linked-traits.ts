import type { Entity, Tone } from '@dfs/engine';
import { chromosome } from '@dfs/kit-bio-2d';
import { grid, panel, polygon, rect, segment, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Course map: curriculum/zoology/README.md, module 10, `sex-linked-traits`.
 * Facts: red-green colour blindness affects about 8 % of men and about
 * 0.5 % of women of northern European ancestry (Birch 2012, J Opt Soc Am A);
 * rates differ between populations. The genes for the red- and
 * green-sensitive cone pigments (opsins) lie at the tip of the long arm of
 * the X (Xq28); the blue-cone pigment gene is on chromosome 7. X-linked
 * recessive inheritance and criss-cross inheritance (NCERT Class 12 ch.
 * 4/5: colour blindness and haemophilia; a son never inherits his
 * father's X). Haemophilia: a clotting factor is missing or low (factor
 * VIII in haemophilia A, factor IX in haemophilia B). Queen Victoria was a
 * carrier; her son Leopold had haemophilia; daughters Alice and Beatrice
 * were carriers; Alice's daughter Alexandra (wife of Nicholas II) was a
 * carrier and her son Alexei had haemophilia; Beatrice's daughter
 * Victoria Eugenie (Queen of Spain) passed it to two sons. DNA from the
 * Romanov remains (Rogaev et al. 2009) showed haemophilia B.
 * Hardy–Weinberg estimate: q = 0.08 in men → q² ≈ 0.0064 in women.
 * Built here from generic shapes: the pedigree symbols and lines, and the
 * Punnett grid with X-linked alleles.
 */

type Entities = Record<string, Entity>;
const T = (x: number, y: number, s: string, size = 16, o: Record<string, unknown> = {}) =>
	text(x, y, s, { size, ...o });

function oval(cx: number, cy: number, rx: number, ry: number, n = 28): number[] {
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

// ── Pedigree pieces ─────────────────────────────────────────────────────────
interface P {
	id: string;
	sex: 'm' | 'f';
	x: number;
	y: number;
	/** affected, or carrier of an X-linked allele (dot) */
	st?: 'aff' | 'xcar';
	name?: string;
}

function person(p: P): Entities {
	const aff = p.st === 'aff';
	const st = { tone: (aff ? 'accent' : 'ink') as Tone, fill: aff ? 0.85 : 0.03, width: 2 };
	const out: Entities = {
		[p.id]:
			p.sex === 'm' ? rect(p.x - 15, p.y - 15, 30, 30, st) : polygon(oval(p.x, p.y, 16, 16), st)
	};
	if (p.st === 'xcar')
		out[`${p.id}d`] = polygon(oval(p.x, p.y, 5, 5, 12), { tone: 'ink', fill: 1, width: 1 });
	if (p.name) out[`${p.id}n`] = T(p.x, p.y + 30, p.name, 14, { bold: false });
	return out;
}

/** Mating line between a and b, and lines down to the children. */
function family(id: string, a: P, b: P, kids: P[]): Entities {
	const [l, r] = a.x < b.x ? [a, b] : [b, a];
	const out: Entities = {
		...person(a),
		...person(b),
		[`${id}m`]: segment(l.x + 16, l.y, r.x - 16, r.y, { width: 2 })
	};
	if (!kids.length) return out;
	const mid = (a.x + b.x) / 2;
	const ky = kids[0]!.y;
	const bar = ky - 38;
	out[`${id}v`] = segment(mid, a.y, mid, bar, { width: 2 });
	const xs = kids.map((k) => k.x);
	const x0 = Math.min(mid, ...xs);
	const x1 = Math.max(mid, ...xs);
	if (x1 > x0) out[`${id}h`] = segment(x0, bar, x1, bar, { width: 2 });
	kids.forEach((k, i) => {
		out[`${id}k${i}`] = segment(k.x, bar, k.x, k.y - 16, { width: 2 });
		Object.assign(out, person(k));
	});
	return out;
}

const gen = (labels: [string, number][]): Entities =>
	Object.fromEntries(labels.map(([s, y], i) => [`gen${i}`, T(40, y, s, 16, { tone: 'muted' })]));

/** A Punnett-style grid with free text in each cell (eggs on top, sperm down the side). */
function xgrid(
	cx: number,
	cy: number,
	top: string[],
	side: string[],
	cells: string[][],
	shade: string[] = []
): Entities {
	const c = 110;
	const W = top.length * c;
	const H = side.length * c;
	const x0 = cx - W / 2;
	const y0 = cy - H / 2;
	const out: Entities = {
		tt: T(cx, y0 - 66, 'eggs (carrier mother)', 15, { tone: 'error' }),
		ts: T(x0 - 28, y0 + H + 30, 'sperm', 15, { tone: 'blue' })
	};
	top.forEach((g, k) => {
		out[`gt${k}`] = polygon(oval(x0 + k * c + c / 2, y0 - 28, 20, 20), {
			tone: 'error',
			fill: 0.15,
			width: 1.6
		});
		out[`gtt${k}`] = T(x0 + k * c + c / 2, y0 - 28, g, 16, { tone: 'error' });
	});
	side.forEach((g, r) => {
		out[`gs${r}`] = polygon(oval(x0 - 28, y0 + r * c + c / 2, 20, 20), {
			tone: 'blue',
			fill: 0.15,
			width: 1.6
		});
		out[`gst${r}`] = T(x0 - 28, y0 + r * c + c / 2, g, 16, { tone: 'blue' });
	});
	side.forEach((_, r) =>
		top.forEach((_, k) => {
			const [g, ph] = cells[r]![k]!.split('|');
			const on = shade.includes(g!);
			out[`c${r}${k}`] = rect(x0 + k * c, y0 + r * c, c, c, {
				tone: on ? 'accent' : 'muted',
				fill: on ? 0.25 : 0.04,
				width: 1.6
			});
			out[`ct${r}${k}`] = T(x0 + k * c + c / 2, y0 + r * c + c / 2 - 12, g!, 17);
			out[`cp${r}${k}`] = T(x0 + k * c + c / 2, y0 + r * c + c / 2 + 14, ph ?? '', 14, {
				tone: 'accent'
			});
		})
	);
	return out;
}

const XC = 'Xᶜ';

// X: long, centromere about 0.39; opsin genes near the bottom (end of the long arm).
const xChr = (x: number, y: number, tone: Tone, allele?: string) =>
	chromosome(x, y, 'single', {
		h: 120,
		centromere: 0.39,
		tone,
		genes: allele ? [{ at: 0.92, text: allele, tone: allele === 'c' ? 'accent' : 'ink' }] : []
	});
const yChr = (x: number, y: number) =>
	chromosome(x, y, 'single', { h: 44, centromere: 0.2, tone: 'blue' });

// ── Scenes ──────────────────────────────────────────────────────────────────
function counts(): Entities {
	return {
		mL: T(200, 80, 'Men', 18),
		men: grid(60, 110, 10, 20, {
			cell: 14,
			shaded: [3, 25, 47, 68, 92, 110, 131, 157, 166, 178, 189, 140, 59, 14, 81, 120],
			tone: 'accent'
		}),
		mN: T(200, 275, 'about 16 in 200 (8 %)', 16, { tone: 'accent' }),
		fL: T(580, 80, 'Women', 18),
		women: grid(440, 110, 10, 20, { cell: 14, shaded: [117], tone: 'accent' }),
		fN: T(580, 275, 'about 1 in 200 (0.5 %)', 16, { tone: 'accent' }),
		note: T(400, 340, 'Red-green colour blindness, people of northern European ancestry', 15, {
			bold: false
		}),
		q: T(400, 380, 'Why such a difference between men and women?', 18, { tone: 'unknown' })
	};
}

function onTheX(): Entities {
	return {
		x: chromosome(200, 210, 'single', {
			h: 230,
			centromere: 0.39,
			tone: 'unknown',
			genes: [{ at: 0.94, text: 'red and green cone pigment genes', tone: 'accent' }]
		}),
		xL: T(200, 370, 'X chromosome', 16),
		y: chromosome(560, 190, 'single', { h: 80, centromere: 0.2, tone: 'unknown' }),
		yL: T(560, 270, 'Y: no copy of these genes', 16),
		blue: T(560, 400, 'blue cone pigment gene: on chromosome 7', 15, { bold: false })
	};
}

function oneOrTwo(): Entities {
	return {
		h1: T(150, 70, 'man: X Y', 17, { tone: 'blue' }),
		a1: xChr(120, 180, 'error', 'c'),
		a2: yChr(180, 160),
		r1: T(150, 290, 'colour blind', 16, { tone: 'accent' }),
		g1: T(150, 318, `${XC}Y`, 17),
		h2: T(400, 70, 'woman: X X', 17, { tone: 'error' }),
		b1: xChr(370, 180, 'error', 'c'),
		b2: xChr(430, 180, 'blue', 'C'),
		r2: T(400, 290, 'carrier, typical vision', 16),
		g2: T(400, 318, `X${XC}`, 17),
		h3: T(650, 70, 'woman: X X', 17, { tone: 'error' }),
		c1: xChr(620, 180, 'error', 'c'),
		c2: xChr(680, 180, 'blue', 'c'),
		r3: T(650, 290, 'colour blind', 16, { tone: 'accent' }),
		g3: T(650, 318, `${XC}${XC}`, 17),
		note: T(400, 380, 'c = colour-blind allele (recessive); C = typical allele', 15, {
			bold: false
		})
	};
}

function square(): Entities {
	return {
		...xgrid(
			280,
			250,
			['X', XC],
			['X', 'Y'],
			[
				['XX|girl', `X${XC}|girl, carrier`],
				['XY|boy', `${XC}Y|boy, colour blind`]
			],
			[`${XC}Y`]
		),
		res: panel(
			480,
			130,
			290,
			['Sons: 1 in 2 colour blind', 'Daughters: 1 in 2 carriers', 'Daughters: none colour blind'],
			{
				title: 'Carrier mother, typical father',
				size: 16,
				highlight: 0
			}
		)
	};
}

function rareInWomen(): Entities {
	return {
		p: panel(
			170,
			90,
			460,
			[
				'Share of X chromosomes with the allele: about 0.08',
				'A man needs one: about 0.08, so 8 %',
				'A woman needs two: $0.08 \\times 0.08 \\approx 0.006$',
				'So about 0.6 %: close to the 0.5 % seen'
			],
			{ title: 'Why women are rarely affected', size: 17, highlight: 2 }
		)
	};
}

function crissCross(): Entities {
	const gf: P = { id: 'gf', sex: 'm', x: 330, y: 100, st: 'aff', name: 'colour blind' };
	const gm: P = { id: 'gm', sex: 'f', x: 470, y: 100 };
	const d: P = { id: 'd', sex: 'f', x: 330, y: 210, st: 'xcar' };
	const s: P = { id: 's', sex: 'm', x: 560, y: 210 };
	const dh: P = { id: 'dh', sex: 'm', x: 200, y: 210 };
	const k1: P = { id: 'k1', sex: 'm', x: 170, y: 320, st: 'aff' };
	const k2: P = { id: 'k2', sex: 'm', x: 250, y: 320 };
	const k3: P = { id: 'k3', sex: 'f', x: 330, y: 320 };
	return {
		...gen([
			['I', 100],
			['II', 210],
			['III', 320]
		]),
		...family('f1', gf, gm, [d, s]),
		...family('f2', dh, d, [k1, k2, k3]),
		notes: panel(
			470,
			262,
			300,
			[
				'His son: typical (gets his Y)',
				'His daughter: carrier (dot)',
				'Her sons: 1 in 2 chance each'
			],
			{
				size: 15
			}
		),
		n4: T(400, 40, 'grandfather → daughter → grandson: criss-cross inheritance', 16, {
			tone: 'accent'
		})
	};
}

function victoria(): Entities {
	const alb: P = { id: 'alb', sex: 'm', x: 360, y: 70 };
	const vic: P = { id: 'vic', sex: 'f', x: 440, y: 70, st: 'xcar', name: 'Victoria' };
	const alice: P = { id: 'alice', sex: 'f', x: 230, y: 160, st: 'xcar', name: 'Alice' };
	const louis: P = { id: 'louis', sex: 'm', x: 300, y: 160 };
	const leo: P = { id: 'leo', sex: 'm', x: 400, y: 160, st: 'aff', name: 'Leopold' };
	const bea: P = { id: 'bea', sex: 'f', x: 520, y: 160, st: 'xcar', name: 'Beatrice' };
	const henry: P = { id: 'henry', sex: 'm', x: 590, y: 160 };
	const alix: P = { id: 'alix', sex: 'f', x: 265, y: 250, st: 'xcar', name: 'Alexandra' };
	const nick: P = { id: 'nick', sex: 'm', x: 335, y: 250 };
	const ena: P = { id: 'ena', sex: 'f', x: 555, y: 250, st: 'xcar', name: 'Victoria Eugenie' };
	const alf: P = { id: 'alf', sex: 'm', x: 625, y: 250 };
	const alexei: P = { id: 'alexei', sex: 'm', x: 300, y: 340, st: 'aff', name: 'Alexei (Russia)' };
	const spain: P = { id: 'spain', sex: 'm', x: 590, y: 340, st: 'aff', name: 'two sons (Spain)' };
	return {
		...gen([
			['I', 70],
			['II', 160],
			['III', 250],
			['IV', 340]
		]),
		...family('v', alb, vic, [alice, leo, bea]),
		...family('a', alice, louis, [alix]),
		...family('b', bea, henry, [ena]),
		...family('r', alix, nick, [alexei]),
		...family('s', ena, alf, [spain]),
		key: T(400, 412, 'simplified: many relatives left out', 14, { bold: false, tone: 'muted' })
	};
}

function recapScene(): Entities {
	return {
		p: panel(
			60,
			70,
			330,
			[
				'Gene on the X, none on the Y',
				'Men: one copy decides',
				'Women: need two copies',
				'Carrier mothers pass it to sons',
				'Fathers never pass it to sons'
			],
			{
				title: 'X-linked recessive',
				size: 16
			}
		),
		...xgrid(
			590,
			250,
			['X', XC],
			['X', 'Y'],
			[
				['XX|girl', `X${XC}|carrier`],
				['XY|boy', `${XC}Y|affected`]
			],
			[`${XC}Y`]
		)
	};
}

const lesson: LessonInput = {
	id: 'sex-linked-traits',
	title: 'Why colour blindness is far commoner in men',
	summary:
		'Genes on the X chromosome follow their own rules: one copy is enough in men, two are needed in women. Colour blindness, haemophilia and a royal family tree.',
	level: 'advanced',
	minutes: 9,
	version: 1,
	requires: ['sex-determination', 'eye-in-detail'],
	metrics: [
		{ key: 'men', label: 'Men affected' },
		{ key: 'women', label: 'Women affected' },
		{ key: 'copies', label: 'X copies in men' }
	],
	goals: [
		{ text: 'Explain why an X-linked recessive allele shows in men with one copy', step: 3 },
		{ text: 'Predict children of a carrier mother with a Punnett square', step: 4 },
		{
			text: 'Explain criss-cross inheritance and why fathers never pass X-linked traits to sons',
			step: 6
		},
		{ text: 'Follow haemophilia through a real family tree', step: 7 }
	],
	steps: [
		{
			short: '8 % and 0.5 %',
			chapter: 'problem',
			title: 'One condition, very unequal odds',
			body: [
				'About <b>8 in 100 men</b> of northern European ancestry cannot easily tell some reds from greens. Among women of the same ancestry it is about <b>1 in 200</b>. Rates differ between populations, but men are much more often affected everywhere.',
				'Men and women have the same eyes and the same cone cells. So why should one sex be affected so much more often?'
			],
			changes: ['+ 200 men, 16 shaded', '+ 200 women, 1 shaded'],
			metrics: { men: '8 %', women: '0.5 %', copies: '?' },
			scene: { entities: counts() }
		},
		{
			short: 'Genes on the X',
			chapter: 'explore',
			title: 'Where the colour genes sit',
			body: [
				'Your retina has three kinds of cone cell, most sensitive to red, green or blue light. Each makes a light-sensitive pigment. The genes for the <b>red and green pigments lie on the X chromosome</b>, near the tip of its long arm.',
				'The Y chromosome is small and carries no copy of them. The blue pigment gene is on an autosome, chromosome 7, so blue-yellow colour blindness, which is rare, affects men and women about equally.'
			],
			changes: ['− the counts', '+ the X with the colour genes marked', '+ the Y without them'],
			metrics: { men: '8 %', women: '0.5 %', copies: '?' },
			scene: { entities: onTheX() }
		},
		{
			short: 'One X or two',
			chapter: 'derive',
			title: 'No spare copy',
			body: [
				'The colour-blind allele, c, is <b>recessive</b>: one typical copy, C, is enough for typical vision. A woman with one c and one C is a <b>carrier</b> and sees colours normally.',
				'A man has only one X. If it carries c, there is no second copy to cover for it, so he is colour blind. Having only one copy of a gene is called being <b>hemizygous</b>.'
			],
			callout: {
				kind: 'concept',
				text: 'A trait whose gene is on the X chromosome is called X-linked (or sex-linked). Colour blindness is X-linked recessive.'
			},
			changes: ['− the single chromosomes', '+ a man (XᶜY), a carrier woman, an affected woman'],
			metrics: { men: '8 %', women: '0.5 %', copies: 1 },
			scene: { entities: oneOrTwo() }
		},
		{
			short: 'Carrier mother',
			chapter: 'derive',
			title: 'A carrier mother and a father with typical vision',
			body: [
				'The mother is XXᶜ, so half her eggs carry the colour-blind allele. The father gives an X to daughters and a Y to sons.',
				'Each son has a <b>1 in 2 chance</b> of being colour blind. Each daughter has a 1 in 2 chance of being a carrier, and none is colour blind, because she always gets the father’s typical X.'
			],
			changes: [
				'− the three people',
				'+ Punnett grid: eggs X, Xᶜ; sperm X, Y',
				'~ the colour-blind son shaded'
			],
			metrics: { men: '8 %', women: '0.5 %', copies: 1 },
			scene: { entities: square() }
		},
		{
			short: 'Why women rarely',
			chapter: 'insight',
			title: 'Two unlucky draws instead of one',
			body: [
				'If about 8 % of men are colour blind, then about 8 % of all X chromosomes in that population carry the allele. A man needs one such X; a woman needs <b>two</b>, one from each parent.',
				'The chance of two is about $0.08 \\times 0.08$, roughly 0.6 %: close to the 0.5 % actually found. The rule explains the numbers.'
			],
			changes: ['− the grid', '+ the calculation'],
			metrics: { men: '8 %', women: '0.5 %', copies: 1 },
			scene: { entities: rareInWomen() }
		},
		{
			short: 'Criss-cross',
			chapter: 'insight',
			title: 'From grandfather to grandson',
			body: [
				'A colour-blind man passes his X to every daughter and his Y to every son. So his <b>sons are never affected through him</b>, and all his daughters are carriers.',
				'Each of those daughters’ sons then has a 1 in 2 chance. The trait hops from a man, through his daughter, to his grandson: <b>criss-cross inheritance</b>.'
			],
			callout: {
				kind: 'tip',
				text: 'In a family tree, a square is a male, a circle a female, a filled shape an affected person, and a dot marks a carrier.'
			},
			changes: ['− the calculation', '+ a three-generation family tree'],
			metrics: { men: '8 %', women: '0.5 %', copies: 1 },
			scene: { entities: crissCross() }
		},
		{
			short: 'The royal disease',
			chapter: 'prove',
			title: 'Haemophilia in Queen Victoria’s family',
			body: [
				'In <b>haemophilia</b>, blood lacks enough of one clotting protein, so bleeding takes much longer to stop. It is X-linked recessive, like colour blindness. Queen Victoria was a carrier: one son, Leopold, had haemophilia, and at least two daughters were carriers.',
				'Through them it reached the royal families of Russia and Spain. In 2009, DNA from the remains of the Russian imperial family showed the exact fault: <b>haemophilia B</b>, a missing clotting factor IX.'
			],
			callout: {
				kind: 'insight',
				text: 'Today people with haemophilia can lead long, active lives with regular treatment that replaces the missing clotting factor.'
			},
			changes: ['− the small family', '+ Queen Victoria’s family tree, simplified'],
			metrics: { men: '8 %', women: '0.5 %', copies: 1 },
			scene: { entities: victoria() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>The red and green cone pigment genes are on the <b>X chromosome</b>; the Y has no copy.</li><li>Men have one X (<b>hemizygous</b>), so one recessive allele shows. Women need two, so they are usually <b>carriers</b>.</li><li>A carrier mother: each son 1 in 2 affected, each daughter 1 in 2 a carrier.</li><li>An affected father passes the allele to all daughters and to no sons: <b>criss-cross inheritance</b>.</li><li>Exam terms: X-linked (sex-linked) recessive, carrier, hemizygous, haemophilia, colour blindness.</li></ul>',
				'So what: never rely on red versus green alone in a chart, a sign or a map; label it too.'
			],
			callout: {
				kind: 'next',
				text: 'Next: read a whole family tree and tell dominant, recessive and X-linked patterns apart.'
			},
			changes: ['− the royal tree', '+ the rule card and the carrier-mother grid'],
			metrics: { men: '8 %', women: '0.5 %', copies: 1 },
			scene: { entities: recapScene() }
		}
	],
	quiz: [
		{
			kind: 'choice',
			question:
				'A man with haemophilia and a woman who is not a carrier have a son. What is the chance the son has haemophilia?',
			choices: [
				{ text: '1 in 2' },
				{ text: 'Almost none: the son gets his father’s Y, not his X', correct: true },
				{ text: '1 in 4' },
				{ text: 'Certain: it passes from father to son' }
			],
			explain:
				'Sons receive the Y from their father and an X from their mother, who here has no haemophilia allele.'
		},
		{
			kind: 'choice',
			question:
				'The same couple (affected father, non-carrier mother) has a daughter. She will be…',
			choices: [
				{ text: 'a carrier, with typical clotting', correct: true },
				{ text: 'affected, like her father' },
				{ text: 'neither carrier nor affected' }
			],
			explain:
				'Every daughter receives her father’s only X, which carries the allele, plus a typical X from her mother.'
		},
		{
			kind: 'number',
			question:
				'In a population, 1 in 10 X chromosomes carries a recessive X-linked allele. Roughly what percentage of women would show the trait?',
			answer: 1,
			unit: '%',
			tolerance: 0.1,
			explain:
				'A woman needs two copies: $0.1 \\times 0.1 = 0.01$, or about 1 %, against 10 % of men.'
		},
		{
			kind: 'choice',
			question: 'Why is blue-yellow colour blindness about equally common in men and women?',
			choices: [
				{
					text: 'Its gene is on an autosome, chromosome 7, so both sexes have two copies',
					correct: true
				},
				{ text: 'Blue cones are found only in women' },
				{ text: 'Its gene is on the Y chromosome' },
				{ text: 'It is caused by diet, not genes' }
			],
			explain:
				'Only genes on the X are present in one copy in men; autosomal genes come in two copies in everyone.'
		}
	]
};

export default lesson;
