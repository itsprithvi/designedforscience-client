import type { Entity, Tone } from '@dfs/engine';
import { circle, panel, polygon, rect, segment, table, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Course map: curriculum/zoology/README.md, module 04, `vaccines`.
 * Built here from generic shapes: the syringe and virus, the antibody graph,
 * the response flow, the history timeline, the herd-immunity crowds and the
 * autism-study bars.
 * Facts: NCERT Class 12 ch. 7 (vaccination and immunisation: antigenic
 * proteins of a pathogen or inactivated/weakened pathogens; memory B and T
 * cells; Jenner); WHO: smallpox declared eradicated 8 May 1980; India’s last
 * wild poliovirus case 13 January 2011 (Howrah); WHO South-East Asia Region,
 * including India, certified polio-free 27 March 2014. Jenner, 14 May 1796:
 * cowpox from Sarah Nelmes into James Phipps, aged 8; later inoculation
 * with smallpox matter caused no disease. Vaccine types: live attenuated
 * (measles, oral polio), inactivated (injected polio), subunit (hepatitis B),
 * toxoid (tetanus, diphtheria), mRNA (some COVID-19 vaccines). Measles needs
 * about 95 % immunity for herd protection (WHO). The 1998 Wakefield paper
 * was retracted by The Lancet in 2010; Hviid et al. 2019 (657,461 Danish
 * children) found no raised autism risk after MMR (hazard ratio 0.93).
 */

type Entities = Record<string, Entity>;
const T = (x: number, y: number, s: string, size = 16, o: Record<string, unknown> = {}) =>
	text(x, y, s, { size, ...o });
const arrow = (x1: number, y1: number, x2: number, y2: number, tone: Tone = 'ink', width = 3) =>
	segment(x1, y1, x2, y2, { arrow: 'end', width, tone });

function virus(p: string, x: number, y: number, r: number, tone: Tone): Entities {
	const out: Entities = { [`${p}c`]: circle(x, y, r, { tone, filled: true }) };
	for (let i = 0; i < 8; i++) {
		const a = (i / 8) * Math.PI * 2;
		out[`${p}s${i}`] = segment(
			x + r * Math.cos(a),
			y + r * Math.sin(a),
			x + (r + 9) * Math.cos(a),
			y + (r + 9) * Math.sin(a),
			{ tone, width: 3 }
		);
	}
	return out;
}

function syringe(x: number, y: number): Entities {
	return {
		barrel: rect(x - 60, y - 14, 100, 28, { tone: 'blue', fill: 0.2, width: 2 }),
		plunger: segment(x - 90, y, x - 60, y, { width: 4, tone: 'muted' }),
		grip: segment(x - 90, y - 14, x - 90, y + 14, { width: 4, tone: 'muted' }),
		needle: segment(x + 40, y, x + 80, y, { width: 2, tone: 'ink' })
	};
}

// ── Step 1: the puzzle ──────────────────────────────────────────────────────
function puzzle(): Entities {
	return {
		...syringe(150, 200),
		sL: T(150, 260, 'today: an injection', 16, { tone: 'blue' }),
		line: arrow(260, 200, 540, 200, 'muted', 3),
		lL: T(400, 170, '10 years pass', 16, { bold: false }),
		...virus('v', 640, 200, 34, 'error'),
		vL: T(640, 270, 'then: the real virus', 16, { tone: 'error' }),
		q: T(400, 340, 'How does the body still know what to do?', 19, { tone: 'unknown' })
	};
}

// ── Step 2: the trick ───────────────────────────────────────────────────────
function graph(): Entities {
	const x0 = 100;
	const base = 350;
	const X = (d: number) => x0 + d * 15;
	const level = (d: number) => {
		const first = d < 3 ? 0 : 55 * Math.exp(-(((d - 14) / 6) ** 2));
		const second = d < 29 ? 0 : 230 * (1 - Math.exp(-(d - 29) / 2.5));
		return first + second;
	};
	const pts: number[] = [];
	for (let d = 0; d <= 40; d += 0.5) pts.push(X(d), base - Math.min(level(d), 240));
	return {
		ax: segment(x0, base, x0 + 620, base, { width: 2 }),
		ay: segment(x0, base, x0, 90, { width: 2 }),
		yL: T(x0 + 10, 80, 'antibodies in the blood', 15, { anchor: 'start', tone: 'accent' }),
		gap: segment(X(22), base - 30, X(25), base + 10, { width: 2, tone: 'muted' }),
		gapL: T(X(23.5), base - 44, 'years later', 15, { tone: 'muted', bold: false }),
		curve: polygon(pts, { open: true, tone: 'accent', width: 3 }),
		g1: arrow(X(0), base + 45, X(0), base + 8, 'blue', 2.5),
		g1L: T(X(0) + 12, base + 45, 'the vaccine: a first meeting with no illness', 15, {
			anchor: 'start',
			tone: 'blue'
		}),
		g2: arrow(X(28), 150, X(28), 200, 'error', 2.5),
		g2L: T(X(28) - 10, 135, 'the real germ: met fast and hard', 15, {
			anchor: 'end',
			tone: 'error'
		})
	};
}

// ── Step 3: what is inside ──────────────────────────────────────────────────
function contents(): Entities {
	return {
		t: table(
			50,
			50,
			[
				['What the vaccine shows the body', 'Examples'],
				['A weakened live germ', 'measles, oral polio drops'],
				['A killed germ', 'injected polio vaccine'],
				['A piece of the germ', 'hepatitis B'],
				['A harmless form of its poison', 'tetanus, diphtheria'],
				['Instructions (mRNA) for one germ protein', 'some COVID-19 vaccines']
			],
			{ colW: [380, 320], rowH: 50, size: 16 }
		),
		note: T(400, 380, 'Every kind shows the germ’s shapes (antigens) without the disease', 16, {
			tone: 'unknown'
		})
	};
}

// ── Step 4: what the body does ──────────────────────────────────────────────
function response(): Entities {
	const box = (
		p: string,
		x: number,
		y: number,
		w: number,
		l1: string,
		l2: string,
		tone: Tone
	): Entities => ({
		[`${p}b`]: rect(x - w / 2, y - 40, w, 80, { tone, fill: 0.12, width: 2 }),
		[`${p}1`]: T(x, y - 10, l1, 16, { tone }),
		[`${p}2`]: T(x, y + 15, l2, 15, { bold: false })
	});
	return {
		...box('a', 130, 140, 200, 'vaccine', 'germ shapes, no illness', 'blue'),
		...box('b', 400, 140, 220, 'lymphocytes', 'find the matching ones', 'unknown'),
		...box('c', 660, 90, 200, 'antibodies', 'fade over months', 'accent'),
		...box('d', 660, 230, 200, 'memory cells', 'stay for years', 'result'),
		k1: arrow(232, 140, 286, 140, 'muted'),
		k2: arrow(512, 125, 556, 100, 'muted'),
		k3: arrow(512, 155, 556, 215, 'muted'),
		side: T(400, 360, 'A sore arm or a mild fever for a day or two', 16, { tone: 'ink' }),
		side2: T(400, 385, 'is the immune system at work, not the disease', 16, { bold: false })
	};
}

// ── Step 5: Jenner ──────────────────────────────────────────────────────────
function jenner(): Entities {
	return {
		pn: panel(
			80,
			50,
			640,
			[
				'Milkmaids who caught mild cowpox rarely caught smallpox',
				'1796: Edward Jenner puts cowpox material into a cut on a boy’s arm',
				'The boy, James Phipps, has a mild illness and recovers',
				'Weeks later: smallpox material on his arm; no smallpox follows'
			],
			{ title: 'England, 1796', size: 17, lineH: 46 }
		),
		v: T(400, 330, '“vaccine” comes from vacca, Latin for cow', 17, { tone: 'accent' }),
		e: T(400, 370, 'Testing on a child like this would not be allowed today', 15, {
			tone: 'muted',
			bold: false
		})
	};
}

// ── Step 6: the timeline ────────────────────────────────────────────────────
function history(): Entities {
	const X = (yr: number) => 80 + ((yr - 1790) / 230) * 640;
	const out: Entities = { line: segment(70, 230, 730, 230, { width: 3, tone: 'muted' }) };
	const marks: [number, string, string, number][] = [
		[1796, '1796', 'Jenner’s cowpox test', 150],
		[1980, '1980', 'smallpox declared eradicated', 150],
		[2011, '2011', 'India’s last polio case', 310],
		[2014, '2014', 'India certified polio-free', 360]
	];
	marks.forEach(([yr, n, l, ly], i) => {
		const x = X(yr);
		out[`m${i}`] = circle(x, 230, 8, { tone: 'accent', filled: true });
		// 2011 and 2014 sit close together, so the 2011 year goes above the line.
		out[`n${i}`] = T(x, ly < 230 || i === 2 ? 205 : 258, n, 15, { tone: 'muted' });
		out[`l${i}`] = T(Math.min(x, 720), ly, l, 16, { anchor: i === 0 ? 'start' : 'end' });
		out[`k${i}`] = segment(x, ly < 230 ? ly + 10 : 268, x, ly < 230 ? 192 : ly - 12, {
			width: 1,
			tone: 'muted'
		});
	});
	out.note = T(
		400,
		60,
		'Smallpox killed hundreds of millions of people in the 20th century alone',
		15,
		{
			tone: 'error',
			bold: false
		}
	);
	return out;
}

// ── Step 7: herd immunity ───────────────────────────────────────────────────
function herd(): Entities {
	const out: Entities = {
		lT: T(200, 50, 'few people immune', 17, { tone: 'error' }),
		rT: T(600, 50, 'most people immune', 17, { tone: 'blue' }),
		div: segment(400, 40, 400, 360, { tone: 'muted', width: 1.5, dashed: true }),
		k1: circle(150, 395, 9, { tone: 'error', filled: true }),
		k1L: T(165, 400, 'ill', 15, { anchor: 'start' }),
		k2: circle(260, 395, 9, { tone: 'blue', filled: true }),
		k2L: T(275, 400, 'immune', 15, { anchor: 'start' }),
		k3: circle(400, 395, 9, { tone: 'muted' }),
		k3L: T(415, 400, 'can catch it', 15, { anchor: 'start' }),
		k4L: T(560, 400, 'the chain is broken', 15, { anchor: 'start', tone: 'blue' })
	};
	// 5 × 6 crowd on each side. Left: the infection has spread widely.
	const leftIll = new Set([7, 8, 13, 14, 15, 19, 20, 21, 25]);
	const leftImmune = new Set([0, 28]);
	const rightIll = new Set([14]);
	const rightOpen = new Set([3, 26]);
	for (let i = 0; i < 30; i++) {
		const r = Math.floor(i / 6);
		const c = i % 6;
		const lx = 70 + c * 52;
		const rx = 470 + c * 52;
		const y = 110 + r * 52;
		const lt: Tone = leftIll.has(i) ? 'error' : leftImmune.has(i) ? 'blue' : 'muted';
		const rt: Tone = rightIll.has(i) ? 'error' : rightOpen.has(i) ? 'muted' : 'blue';
		out[`l${i}`] = circle(lx, y, 16, { tone: lt, filled: lt !== 'muted' });
		out[`r${i}`] = circle(rx, y, 16, { tone: rt, filled: rt !== 'muted' });
	}
	return out;
}

// ── Step 8: the autism myth ─────────────────────────────────────────────────
function autism(): Entities {
	const base = 330;
	return {
		axis: segment(180, base, 620, base, { width: 2 }),
		b1: rect(240, base - 150, 120, 150, { tone: 'muted', fill: 0.35, width: 2 }),
		b1L: T(300, base + 25, 'not given MMR', 16),
		b2: rect(440, base - 140, 120, 140, { tone: 'blue', fill: 0.35, width: 2 }),
		b2L: T(500, base + 25, 'given MMR', 16, { tone: 'blue' }),
		h: T(400, 90, 'Autism rate in 657,461 Danish children (2019 study)', 16),
		r: T(400, 130, 'about the same in both groups', 17, { tone: 'result' }),
		n: T(400, 400, 'Bars show relative rates, not counts', 15, { tone: 'muted', bold: false })
	};
}

const lesson: LessonInput = {
	id: 'vaccines',
	title: 'How a vaccine teaches your body',
	summary:
		'How can an injection today protect you from a virus you meet ten years from now? See how a vaccine gives the immune system its memory without the illness, how it ended smallpox and polio in India, and why it protects people who cannot be vaccinated.',
	level: 'beginner',
	minutes: 9,
	version: 1,
	requires: ['bodys-defences'],
	metrics: [
		{ key: 'shown', label: 'Body is shown' },
		{ key: 'result', label: 'Result' }
	],
	goals: [
		{ text: 'Explain how a vaccine creates memory cells without the disease', step: 4 },
		{ text: 'Name the main kinds of vaccine content', step: 3 },
		{ text: 'Describe Jenner’s cowpox experiment', step: 5 },
		{ text: 'Explain herd immunity', step: 7 },
		{ text: 'Know the evidence that vaccines do not cause autism', step: 8 }
	],
	steps: [
		{
			short: 'Ten years on',
			chapter: 'problem',
			title: 'An injection that waits',
			body: [
				'A child gets an injection against measles. Ten years later she sits next to someone with measles, a virus that infects most unprotected people who share a room with it. She stays well.',
				'The injection is long gone. <b>How can something done today protect her from a virus she meets years later?</b>'
			],
			changes: ['+ an injection today', '+ the real virus years later', '+ the question'],
			metrics: { shown: '?', result: '?' },
			scene: { entities: puzzle() }
		},
		{
			short: 'The trick',
			chapter: 'insight',
			title: 'Memory without the illness',
			body: [
				'You have seen how the body remembers: the second meeting with a germ is fast and strong, while the first is slow and makes you ill.',
				'A <b>vaccine</b> arranges a safe first meeting. It shows the immune system what a germ looks like without causing the disease. The body builds <b>memory cells</b>, so the real germ, when it comes, gets the fast, strong second response.'
			],
			changes: ['− syringe and virus', '+ graph: the vaccine is the first meeting'],
			metrics: { shown: 'germ shapes', result: 'memory' },
			scene: { entities: graph() }
		},
		{
			short: 'What is in it',
			chapter: 'explore',
			title: 'What a vaccine contains',
			body: [
				'The immune system recognises a germ by its surface shapes, its <b>antigens</b>. So a vaccine needs those shapes, not the whole working germ.',
				'Some vaccines use a <b>weakened</b> live germ that cannot cause the illness in healthy people. Some use a <b>killed</b> germ, a <b>piece</b> of one, or a harmless form of the poison a germ makes. Newer mRNA vaccines give your cells instructions to make one germ protein for a short time.'
			],
			changes: ['− graph', '+ table: kinds of vaccine'],
			metrics: { shown: 'antigens', result: '?' },
			scene: { entities: contents() }
		},
		{
			short: 'In the body',
			chapter: 'explore',
			title: 'What happens after the injection',
			body: [
				'Lymphocytes whose antibodies fit the vaccine’s shapes multiply. Some make antibodies, which fade over the following months. Others become <b>memory cells</b> that can last for years, for some vaccines for life.',
				'A sore arm or a mild fever for a day or two is common. It is the immune response, not the disease.'
			],
			callout: {
				kind: 'tip',
				text: 'Some vaccines need more than one dose, or a booster years later, to build strong enough memory. Tetanus is an example.'
			},
			changes: ['− table', '+ flow: vaccine → lymphocytes → antibodies and memory cells'],
			metrics: { shown: 'antigens', result: 'memory cells' },
			scene: { entities: response() }
		},
		{
			short: 'Jenner',
			chapter: 'prove',
			title: 'How we know: the milkmaids and the cowpox',
			body: [
				'Smallpox was one of the deadliest diseases in history. In England people noticed that milkmaids who had caught <b>cowpox</b>, a mild disease from cows’ udders, seemed not to catch smallpox.',
				'In 1796 the doctor Edward Jenner tested it. He scratched cowpox material into a boy’s arm, then weeks later exposed him to smallpox material. The boy stayed well. The two viruses are similar enough that memory of one guards against the other.'
			],
			changes: ['− flow diagram', '+ Jenner’s experiment, step by step'],
			metrics: { shown: 'cowpox', result: 'no smallpox' },
			scene: { entities: jenner() }
		},
		{
			short: 'Wins',
			chapter: 'explore',
			title: 'Diseases beaten by vaccines',
			body: [
				'After a worldwide vaccination campaign, the World Health Organization (WHO) declared smallpox <b>eradicated</b> in 1980. It is the only human disease ever wiped out.',
				'India ran huge Pulse Polio drives, giving polio drops to millions of children on single days. Its last case of wild polio was in 2011, and in 2014 the WHO certified India <b>polio-free</b>.'
			],
			changes: ['− Jenner panel', '+ timeline: 1796 to 2014'],
			metrics: { shown: 'antigens', result: 'smallpox gone, polio-free India' },
			scene: { entities: history() }
		},
		{
			short: 'Herd immunity',
			chapter: 'insight',
			title: 'Protecting people who cannot be vaccinated',
			body: [
				'A germ spreads by jumping from one person to the next. When few people are immune, it finds chain after chain. When most are immune, an ill person meets mostly people it cannot infect, and the chain breaks.',
				'This is <b>herd immunity</b>. It protects newborns too young for a vaccine and people whose immune systems are weak. Measles spreads so easily that about 95 % of people need to be immune.'
			],
			changes: ['− timeline', '+ two crowds: few immune and most immune'],
			metrics: { shown: 'antigens', result: 'chains broken' },
			scene: { entities: herd() }
		},
		{
			short: 'Autism myth',
			chapter: 'insight',
			title: 'Vaccines do not cause autism',
			body: [
				'In 1998 a paper claimed a link between the measles, mumps and rubella (MMR) vaccine and autism. It was found to be dishonest; the journal withdrew it in 2010 and its main author lost his licence to practise medicine.',
				'Since then, large studies have looked for a link. A Danish study of more than 650,000 children found the autism rate was about the same whether or not they had the MMR vaccine.'
			],
			callout: {
				kind: 'warn',
				text: 'Vaccines do not cause autism. Signs of autism often become noticeable around the age many vaccines are given, which made the false link easy to believe.'
			},
			changes: ['− crowds', '+ bars: autism rates with and without MMR'],
			metrics: { shown: 'evidence', result: 'no link' },
			scene: { entities: autism() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>A <b>vaccine</b> shows the immune system a harmless form or part of a germ (its <b>antigens</b>).</li><li>The body makes antibodies and <b>memory cells</b> without the illness; the real germ later meets a fast, strong response.</li><li>Jenner’s cowpox experiment (1796) was the first vaccine; smallpox was declared eradicated in 1980; India was certified polio-free in 2014.</li><li><b>Herd immunity</b>: when most people are immune, the germ cannot spread, protecting those who cannot be vaccinated.</li><li>Vaccines do not cause autism.</li></ul>',
				'So what: keep your vaccination card. India’s Universal Immunisation Programme gives the childhood vaccines free.'
			],
			callout: { kind: 'next', text: 'Next: antibiotics, and why they cannot cure a cold.' },
			changes: ['− bars', '+ the injection and the virus, explained'],
			metrics: { shown: 'antigens', result: 'memory' },
			scene: {
				entities: {
					...puzzle(),
					q: T(400, 340, 'Memory cells from the vaccine are still waiting', 19, { tone: 'result' })
				}
			}
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'What does a vaccine contain?',
			choices: [
				{ text: 'An antibiotic that kills the germ' },
				{ text: 'A harmless form or part of a germ, so the body learns its shapes', correct: true },
				{ text: 'Ready-made antibodies that last for life' }
			],
			explain:
				'A vaccine shows the immune system a germ’s antigens so it builds its own antibodies and memory cells.'
		},
		{
			kind: 'choice',
			question:
				'The day after a vaccine, Arjun has a sore arm and a slight fever. What is the best explanation?',
			choices: [
				{ text: 'His immune system is responding to the vaccine', correct: true },
				{ text: 'The vaccine has given him the full disease' },
				{ text: 'The vaccine did not work' }
			],
			explain:
				'Mild soreness or fever for a day or two is the immune response at work, which is exactly what builds memory.'
		},
		{
			kind: 'choice',
			question: 'A baby is too young for the measles vaccine. What protects her best?',
			choices: [
				{ text: 'Staying indoors during the monsoon' },
				{ text: 'Taking antibiotics' },
				{ text: 'Almost everyone around her being vaccinated', correct: true }
			],
			explain:
				'Herd immunity: if the people around her are immune, the virus cannot reach her through them.'
		},
		{
			kind: 'choice',
			question: 'Why did cowpox protect Jenner’s patient against smallpox?',
			choices: [
				{ text: 'Cowpox killed the smallpox virus directly' },
				{
					text: 'The viruses are similar, so memory cells made against cowpox also recognised smallpox',
					correct: true
				},
				{ text: 'Cowpox made the boy too weak to catch anything else' }
			],
			explain:
				'Their antigens are alike enough that the immune memory from cowpox fitted smallpox too.'
		}
	]
};

export default lesson;
