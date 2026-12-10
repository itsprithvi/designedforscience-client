import type { Entity, Tone } from '@dfs/engine';
import { animal, bodyOutline } from '@dfs/kit-bio-2d';
import { axes, circle, plot, rect, segment, table, text, type Frame } from '@dfs/kit-math-2d';
import type { CaseStudyInput } from '../schema';

/*
 * Case: why-fever-helps (curriculum/zoology/cases/README.md, row 4).
 * Uses innate-immunity (cytokines such as interleukin-1 reach the
 * hypothalamus and raise its set point; shivering on the way up, sweating
 * when it breaks; Kluger's 1975 lizards) and keeping-warm-and-cool
 * (hypothalamus as thermostat, negative feedback, shivering, sweating,
 * vasoconstriction, fever usually 38 °C or more, heat stroke above about
 * 40 °C with confusion).
 *
 * Facts checked: the set point is raised through prostaglandin E₂ (PGE₂)
 * made in and around the hypothalamus in response to cytokines (Guyton &
 * Hall; Evans, Repasky & Fisher 2015, Nat. Rev. Immunol.). Fever threshold
 * usually 38.0 °C (README "≥ 38 °C" kept). Evidence: desert iguanas
 * (Dipsosaurus dorsalis) infected with bacteria survived better when kept
 * warmer (Kluger, Ringler & Anver 1975, Science); blocking their fever with a
 * salicylate raised deaths (Bernheim & Kluger 1976, Science). In people:
 * some microbes multiply more slowly and some immune cells work faster at
 * fever temperatures, but clinical evidence is limited (README "verify
 * strength of evidence": stated as limited). Energy cost: metabolism rises
 * roughly 10–13 % per 1 °C (classic figure). Heat stroke: set point normal,
 * cooling overwhelmed. Doctor: NHS guidance (a baby under 3 months at 38 °C
 * or more; stiff neck, rash, confusion, breathing difficulty, fits).
 *
 * The fever curve is a model (same as the innate-immunity lesson): set point
 * 37 → 39 °C at hour 1, back at hour 6; body temperature approaches it at
 * 0.9 per hour.
 * Built from generic shapes: thermometer, signal chain, the graph.
 */

type Entities = Record<string, Entity>;
const T = (x: number, y: number, s: string, size = 16, o: Record<string, unknown> = {}) =>
	text(x, y, s, { size, ...o });
const arrow = (x1: number, y1: number, x2: number, y2: number, tone: Tone = 'ink', width = 3) =>
	segment(x1, y1, x2, y2, { arrow: 'end', width, tone });

// ── Step 1: shivering at 38.4 °C ────────────────────────────────────────────
function puzzle(): Entities {
	return {
		tube: rect(130, 90, 28, 220, { tone: 'ink', fill: 0, width: 2.5 }),
		merc: rect(136, 140, 16, 176, { tone: 'error', fill: 0.8, width: 0 }),
		bulb: circle(144, 332, 24, { tone: 'error', filled: true }),
		read: T(144, 64, '38.4 °C', 22, { tone: 'error' }),
		kid: animal(400, 210, 'human', { s: 1.3, tone: 'blue' }),
		blanket: rect(330, 230, 140, 90, { tone: 'given', fill: 0.8, width: 2 }),
		kidL: T(400, 350, '“I’m freezing”: shivering', 18, { tone: 'blue' }),
		q: T(640, 200, 'hot, yet', 20, { tone: 'unknown' }),
		q2: T(640, 230, 'feeling cold?', 20, { tone: 'unknown' }),
		q3: T(640, 280, '?', 44, { tone: 'unknown' })
	};
}

// ── Step 2: the signal chain ────────────────────────────────────────────────
const CHAIN: [string, string, Tone][] = [
	['germs', 'enter the body', 'error'],
	['white cells', 'release cytokines', 'given'],
	['hypothalamus', 'makes PGE₂', 'unknown'],
	['set point', '37 → 39 °C', 'accent']
];
function chain(): Entities {
	const e: Entities = {};
	CHAIN.forEach(([name, what, tone], i) => {
		const x = 40 + i * 190;
		e[`b${i}`] = rect(x, 150, 150, 90, { tone, fill: 0.15, width: 2 });
		e[`n${i}`] = T(x + 75, 180, name, 17, { tone });
		e[`w${i}`] = T(x + 75, 210, what, 15, { bold: false });
		if (i < 3) e[`a${i}`] = arrow(x + 154, 195, x + 186, 195, 'ink', 3);
	});
	e.note = T(400, 300, 'The germ does not heat you: your own brain turns the thermostat up', 17, {
		tone: 'accent'
	});
	e.note2 = T(400, 340, 'PGE₂ = prostaglandin E₂, a local signalling molecule', 15, {
		bold: false
	});
	return e;
}

// ── Step 3: the fever graph (a model) ───────────────────────────────────────
const G: Frame = { x: 100, y: 80, w: 440, h: 240, xmin: 0, xmax: 10, ymin: 36, ymax: 40 };
const setPoint = (t: number) => (t >= 1 && t < 6 ? 39 : 37);
function bodyAt(tEnd: number): { pts: number[]; y: number } {
	const pts: number[] = [];
	let y = 37;
	const dt = 0.05;
	for (let t = 0; t <= 10 + 1e-9; t += dt) {
		pts.push(Math.round(t * 100) / 100, Math.round(y * 1000) / 1000);
		if (t >= tEnd - 1e-9) break;
		y += (setPoint(t) - y) * 0.9 * dt;
	}
	return { pts, y };
}
const sxG = (v: number) => G.x + ((v - G.xmin) / (G.xmax - G.xmin)) * G.w;
const syG = (v: number) => G.y + G.h - ((v - G.ymin) / (G.ymax - G.ymin)) * G.h;
function course(t: number) {
	const { pts, y } = bodyAt(t);
	const sp = setPoint(t);
	const gap = sp - y;
	const [feel, tone]: [string, Tone] =
		gap > 0.3
			? ['below the set point: shivers, feels cold', 'blue']
			: gap < -0.3
				? ['above the set point: sweats, feels hot', 'accent']
				: y >= 38
					? ['at the new set point: hot, no longer shivering', 'error']
					: ['at the set point: comfortable', 'result'];
	return {
		scene: {
			entities: {
				ax: axes(G, { xstep: 1, ystep: 1, xlabel: 'hours (a model)', ylabel: 'temperature (°C)' }),
				sp: plot(G, [0, 37, 1, 37, 1, 39, 6, 39, 6, 37, 10, 37], {
					tone: 'unknown',
					width: 2.5,
					dashed: true
				}),
				spL: T(sxG(3.5), syG(39) - 20, 'set point', 15, { tone: 'unknown' }),
				bt: plot(G, pts, { tone: 'error', width: 3.5 }),
				now: circle(sxG(t), syG(y), 9, { tone, filled: true }),
				read: T(670, 110, `body: ${y.toFixed(1)} °C`, 20, { tone: 'error' }),
				readS: T(670, 150, `set point: ${sp} °C`, 18, { tone: 'unknown' }),
				feelA: T(670, 220, feel.split(': ')[0]!, 17, { tone, w: 230 }),
				feelB: T(670, 250, feel.split(': ')[1]!, 17, { tone, w: 230 })
			} as Entities
		},
		metrics: { temp: `${y.toFixed(1)} °C`, sp: `${sp} °C`, feel: feel.split(': ')[1]! }
	};
}

// ── Step 4: evidence ────────────────────────────────────────────────────────
function evidence(): Entities {
	return {
		t: table(
			50,
			50,
			[
				['Evidence', 'What it showed'],
				['infected desert lizards, 1975', 'kept warmer: more survived'],
				['their fever blocked by a drug, 1976', 'more died'],
				['lab studies of human cells', 'some immune cells work faster'],
				['some germs in the lab', 'multiply more slowly when warmer']
			],
			{ colW: [330, 370], rowH: 50, header: true, size: 16 }
		),
		cost: T(400, 345, 'The cost: metabolism up roughly 10–13 % per 1 °C', 16, { tone: 'accent' }),
		cost2: T(400, 375, 'Human trials: evidence still limited', 16, { bold: false })
	};
}

// ── Step 5: fever is not heat stroke ────────────────────────────────────────
function notHeatstroke(): Entities {
	return {
		t: table(
			80,
			60,
			[
				['', 'Fever', 'Heat stroke'],
				['set point', 'raised (e.g. 39 °C)', 'normal, about 37 °C'],
				['body', 'controls its rise', 'cooling overwhelmed'],
				['usually', 'below about 40 °C', 'above about 40 °C'],
				['fever medicines', 'lower the set point', 'do not help']
			],
			{ colW: [170, 230, 240], rowH: 50, header: true, size: 16, highlightCol: 2, tone: 'error' }
		),
		note: T(400, 360, 'Hot skin and confusion after heat exposure: an emergency', 18, {
			tone: 'error'
		})
	};
}

// ── Step 6: when to see a doctor ────────────────────────────────────────────
function doctor(): Entities {
	return {
		b: bodyOutline(140, 230, { show: ['body', 'brain', 'lungs'], highlight: ['brain', 'lungs'] }),
		t: table(
			280,
			60,
			[
				['See a doctor promptly if'],
				['a baby under 3 months has 38 °C or more'],
				['stiff neck, a rash, confusion or a fit'],
				['difficulty breathing'],
				['fever lasts more than a few days'],
				['the person seems very unwell']
			],
			{ colW: [460], rowH: 50, header: true, size: 16 }
		)
	};
}

function recap(): Entities {
	return {
		...chain(),
		note: T(400, 320, 'Fever: a raised set point, usually a defence', 19, { tone: 'result' }),
		note2: T(400, 360, 'Shiver on the way up, sweat when it breaks', 16, { bold: false })
	};
}

const study: CaseStudyInput = {
	category: 'health',
	uses: ['innate-immunity', 'keeping-warm-and-cool'],
	lesson: {
		id: 'why-fever-helps',
		title: 'Why a fever can help you',
		summary:
			'A child with 38.4 °C shivers under a blanket, saying she is cold. The brain’s thermostat explains the puzzle, and why a fever is usually a defence, not the disease.',
		level: 'intermediate',
		minutes: 6,
		version: 1,
		requires: [],
		metrics: [
			{ key: 'temp', label: 'Body temperature' },
			{ key: 'sp', label: 'Set point' },
			{ key: 'feel', label: 'Feels' }
		],
		steps: [
			{
				short: 'Hot but cold',
				chapter: 'problem',
				title: 'Why shiver with a fever?',
				body: [
					'A child with a cold has a temperature of 38.4 °C, above the usual fever line of 38 °C. Yet she is shivering under a blanket and says she is freezing.',
					'Her body is hotter than usual, but feels cold. <b>What is going on, and is the fever helping her or harming her?</b>'
				],
				changes: ['+ a thermometer at 38.4 °C', '+ a shivering child', '+ the question'],
				metrics: { temp: '38.4 °C', sp: '?', feel: 'cold' },
				scene: { entities: puzzle() }
			},
			{
				short: 'The thermostat',
				chapter: 'derive',
				title: 'The brain turns its own thermostat up',
				body: [
					'Your <b>hypothalamus</b> holds the body near a <b>set point</b>, about 37 °C, by negative feedback. When germs get in, white cells release signalling proteins called <b>cytokines</b> (such as interleukin-1).',
					'Carried in the blood to the brain, they make cells in and around the hypothalamus produce <b>prostaglandin E₂ (PGE₂)</b>. PGE₂ raises the set point, say to 39 °C. Now 37 °C counts as “too cold”.'
				],
				changes: ['− the child', '+ the chain from germs to the set point'],
				metrics: { temp: '38.4 °C', sp: 'raised, e.g. 39 °C', feel: 'cold' },
				scene: { entities: chain() }
			},
			{
				short: 'Follow a fever',
				chapter: 'explore',
				title: 'Follow a fever hour by hour',
				body: [
					'Drag the slider through a fever (a model). When the set point jumps up, the body is below it: you <b>shiver</b>, skin vessels narrow, and you feel cold while your temperature climbs.',
					'When the set point drops back, the body is suddenly above it: you <b>sweat</b>, skin vessels widen, and you feel hot. People say the fever has “broken”.'
				],
				changes: ['− the chain', '+ a graph of set point and body temperature', '+ slider: hours'],
				metrics: course(2).metrics,
				interact: {
					kind: 'slider',
					controls: [{ key: 't', label: 'Hours', min: 0, max: 10, step: 0.5, value: 2 }]
				},
				scene: course(2).scene,
				live: (v) => course(Math.max(0, Math.min(10, Number(v.t))))
			},
			{
				short: 'Does it help?',
				chapter: 'prove',
				title: 'How do we know a fever helps?',
				body: [
					'In 1975, desert lizards infected with bacteria were kept at different temperatures. Lizards get their heat mainly from outside, so they make a “fever” by moving somewhere warmer. Those kept warmer survived better, and in a 1976 study, lizards whose fever was blocked by a drug died more often.',
					'In lab studies, some germs multiply more slowly, and some immune cells work faster, at fever temperatures. The evidence in people is <b>more limited</b>, but it points the same way. The price is energy: metabolism rises roughly 10–13 % for each 1 °C.'
				],
				changes: ['− the graph', '+ a table of evidence', '+ the cost'],
				metrics: { temp: 'up to about 39 °C', sp: '39 °C', feel: '—' },
				scene: { entities: evidence() }
			},
			{
				short: 'Not heat stroke',
				chapter: 'insight',
				title: 'A fever is not heat stroke',
				body: [
					'In a fever the thermostat is turned up on purpose and the body steers towards it. In <b>heat stroke</b>, the set point is normal, but the body cannot shed heat fast enough, on a hot humid day for example, and the core climbs above about 40 °C.',
					'Fever medicines work by lowering the raised set point. In heat stroke there is no raised set point to lower, so they do not help; it needs emergency cooling in hospital.'
				],
				callout: {
					kind: 'warn',
					text: 'A higher number is not always a worse illness, and a fever is not the germ “burning” you. What matters most is how unwell the person seems, their age, and the warning signs in the next step.'
				},
				changes: ['− the evidence', '+ fever and heat stroke side by side'],
				metrics: { temp: '—', sp: 'raised vs normal', feel: '—' },
				scene: { entities: notHeatstroke() }
			},
			{
				short: 'See a doctor',
				chapter: 'insight',
				title: 'When a fever needs a doctor',
				body: [
					'Most fevers from everyday infections pass in a few days. A fever is a sign, though, and some causes are serious: in India, dengue, malaria and typhoid all begin with fever.',
					'See a doctor promptly for a baby under 3 months with 38 °C or more; a stiff neck, a rash, confusion or a fit; difficulty breathing; a fever lasting more than a few days; or anyone who seems very unwell.'
				],
				changes: ['− the comparison', '+ the warning signs'],
				metrics: { temp: '—', sp: '—', feel: '—' },
				scene: { entities: doctor() }
			},
			{
				short: 'Recap',
				chapter: 'recap',
				title: 'Recap',
				body: [
					'<ul class="takeaways"><li>Cytokines from white cells make the hypothalamus produce <b>PGE₂</b>, which raises the <b>set point</b>.</li><li>Below the new set point you shiver and feel cold; when it falls back you sweat: the fever breaks.</li><li>Warmer infected lizards survived better; in people a moderate fever slows some germs and speeds some immune cells, though the evidence is limited.</li><li>Heat stroke is different: normal set point, cooling overwhelmed.</li><li>Zoology used: innate immunity; keeping warm and cool.</li></ul>'
				],
				changes: ['− the warning signs', '+ the chain and the idea'],
				metrics: { temp: '—', sp: 'raised in fever', feel: '—' },
				scene: { entities: recap() }
			}
		],
		quiz: [
			{
				kind: 'choice',
				question: 'What actually raises body temperature during a fever?',
				choices: [
					{ text: 'Heat given off by the multiplying germs' },
					{ text: 'The hypothalamus raising its set point', correct: true },
					{ text: 'Sweat glands that stop working' }
				],
				explain:
					'Cytokines lead to PGE₂ in the hypothalamus, which raises the set point; shivering then heats the body up to it.'
			},
			{
				kind: 'choice',
				question:
					'Hours into a fever, a man suddenly feels hot and drenched in sweat though his temperature is falling. What has happened?',
				choices: [
					{ text: 'The infection has spread to his skin' },
					{ text: 'He now has heat stroke' },
					{ text: 'His set point has dropped, so his body is above it and cooling', correct: true },
					{ text: 'His sweat glands are fighting the germs' }
				],
				explain:
					'When the set point falls back, the body is too warm for it, so sweating and widened skin vessels shed heat.'
			},
			{
				kind: 'choice',
				question: 'Why do fever medicines not help a person with heat stroke?',
				choices: [
					{ text: 'Heat stroke is caused by a virus the medicine cannot reach' },
					{
						text: 'In heat stroke the set point is normal; the body just cannot lose heat',
						correct: true
					},
					{ text: 'They do help: heat stroke is simply a very high fever' }
				],
				explain:
					'Fever medicines lower a raised set point; in heat stroke the set point is not raised, so cooling is what is needed.'
			}
		]
	}
};

export default study;
