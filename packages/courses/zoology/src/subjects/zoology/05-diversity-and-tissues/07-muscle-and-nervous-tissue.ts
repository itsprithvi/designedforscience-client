import type { Entity } from '@dfs/engine';
import { heart, neuron, skeletonJoint } from '@dfs/kit-bio-2d';
import { circle, polygon, rect, segment, table, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Course map: curriculum/zoology/README.md, module 05, `muscle-and-nervous-tissue`.
 * Facts: NCERT Class 11 ch. 7 §7.1.3–7.1.4. Muscle: long cylindrical fibres
 * of myofibrils that contract in response to stimulation and then relax.
 * Skeletal: attached to bones, striated, fibres bundled in parallel inside a
 * sheath of connective tissue. Smooth: fibres taper at both ends, no
 * striations, held by cell junctions; walls of blood vessels, stomach and
 * intestine; involuntary. Cardiac: only in the heart; membranes fused by cell
 * junctions; communication junctions (intercalated discs) let the cells
 * contract as a unit. Neural tissue: neurons are excitable cells; neuroglia
 * protect and support neurons and make up more than half the volume of
 * neural tissue; a stimulated neuron carries an electrical disturbance along
 * its membrane that, at its endings, can stimulate or inhibit the next cells.
 * Physiology (Guyton & Hall; Tortora): skeletal fibres are multinucleate
 * with peripheral nuclei, voluntary; smooth fibres have one central
 * nucleus; cardiac cells are branched, usually one central nucleus, gap
 * junctions in the intercalated discs; the heartbeat starts in the heart's
 * own pacemaker (SA node), nerves only change the rate; transplanted hearts
 * have no nerve connection yet beat; fastest myelinated fibres conduct at
 * up to about 120 m/s; myelin is made by glial cells (Schwann cells,
 * oligodendrocytes).
 * Pictures built from generic shapes: skeletal, smooth and cardiac muscle,
 * the spreading signal in cardiac muscle, glial cells.
 */

type Entities = Record<string, Entity>;

const T = (x: number, y: number, s: string, size = 16, o: Record<string, unknown> = {}) =>
	text(x, y, s, { size, ...o });
const r1 = (v: number) => Math.round(v * 10) / 10;

function ell(cx: number, cy: number, rx: number, ry = rx, n = 20): number[] {
	const out: number[] = [];
	for (let i = 0; i < n; i++) {
		const a = (i / n) * Math.PI * 2;
		out.push(r1(cx + rx * Math.cos(a)), r1(cy + ry * Math.sin(a)));
	}
	return out;
}
function spindle(cx: number, cy: number, len: number, h: number): number[] {
	const top: number[] = [];
	const bot: number[] = [];
	for (let i = 0; i <= 12; i++) {
		const t = i / 12;
		const x = cx - len / 2 + t * len;
		const half = (h / 2) * Math.sin(Math.PI * t);
		top.push(r1(x), r1(cy - half));
		bot.unshift(r1(cy + half));
		bot.unshift(r1(x));
	}
	return [...top, ...bot];
}
const nuc = (x: number, y: number, rx: number, ry: number) =>
	polygon(ell(r1(x), r1(y), rx, ry), { tone: 'unknown', fill: 0.55, width: 1 });

// ── Step 1: finger and heart ────────────────────────────────────────────────
function opening(): Entities {
	return {
		arm: skeletonJoint(200, 200, 'hinge', { s: 0.55, angle: 90 }),
		h: heart(590, 200, { s: 0.5 }),
		aL: T(200, 360, 'bends when you decide', 17, { tone: 'accent' }),
		hL: T(590, 360, 'beats whatever you decide', 17, { tone: 'error' }),
		q: T(400, 410, 'Both are muscle. Why does only one obey you?', 17, { tone: 'unknown' })
	};
}

// ── Step 2: all muscle shortens ─────────────────────────────────────────────
function armLive(angle: number) {
	const a = Math.max(10, Math.min(140, angle));
	return {
		scene: {
			entities: {
				arm: skeletonJoint(250, 210, 'hinge', {
					s: 0.75,
					angle: a,
					labels: ['biceps', 'triceps'],
					highlight: a > 75 ? 'biceps' : 'triceps'
				}),
				r1: T(650, 140, 'A muscle can only pull:', 16),
				r2: T(650, 166, 'its fibres shorten, then relax', 15, { bold: false }),
				r3: T(650, 230, a > 75 ? 'biceps contracting' : 'triceps contracting', 16, {
					tone: 'accent'
				}),
				r4: T(650, 256, a > 75 ? 'elbow bends' : 'elbow straightens', 15, { bold: false })
			}
		},
		metrics: { type: 'skeletal', control: 'voluntary' }
	};
}

// ── Step 3: skeletal muscle ─────────────────────────────────────────────────
function skeletal(): Entities {
	const out: Entities = {
		sheath: rect(70, 100, 660, 230, { tone: 'muted', fill: 0, width: 2, dashed: true }),
		sL: T(400, 80, 'sheath of connective tissue round a bundle', 15, { tone: 'muted' }),
		f1: T(400, 360, 'long, unbranched fibres; stripes; many nuclei at the edge', 16),
		f2: T(400, 388, 'attached to bones; under your control', 15, { bold: false, tone: 'accent' })
	};
	[115, 185, 255].forEach((y, k) => {
		out[`f${k}b`] = rect(90, y, 620, 60, { tone: 'error', fill: 0.15, width: 1.5 });
		for (let i = 0; i < 38; i++) {
			const x = 100 + i * 16;
			out[`st${k}_${i}`] = segment(x, y + 3, x, y + 57, { width: i % 2 ? 1 : 2.5, tone: 'error' });
		}
		for (let i = 0; i < 5; i++)
			out[`n${k}_${i}`] = nuc(150 + i * 120 + k * 30, i % 2 ? y + 5 : y + 55, 14, 4);
	});
	return out;
}

// ── Step 4: smooth muscle ───────────────────────────────────────────────────
function smooth(): Entities {
	const out: Entities = {
		f1: T(400, 340, 'spindle-shaped cells, one central nucleus, no stripes', 16),
		f2: T(400, 368, 'walls of the gut, blood vessels, bladder, uterus', 15, { bold: false }),
		f3: T(400, 394, 'not under your control: involuntary', 15, { bold: false, tone: 'accent' })
	};
	for (let r = 0; r < 6; r++) {
		const y = 90 + r * 38;
		const off = r % 2 ? 90 : 0;
		for (let i = 0; i < 4; i++) {
			const cx = 150 + off + i * 180;
			if (cx > 660) continue;
			out[`c${r}_${i}`] = polygon(spindle(cx, y, 200, 36), {
				tone: 'error',
				fill: 0.15,
				width: 1.5
			});
			out[`n${r}_${i}`] = nuc(cx, y, 16, 4);
		}
	}
	return out;
}

// ── Steps 5–6: cardiac muscle ───────────────────────────────────────────────
const CELLS: [number, number][] = [];
for (let r = 0; r < 3; r++) for (let c = 0; c < 5; c++) CELLS.push([r, c]);

function cardiac(spread: number) {
	const lit = (c: number) => spread >= 0 && c <= spread;
	const out: Entities = {};
	CELLS.forEach(([r, c]) => {
		const x = 90 + c * 125 + (r % 2) * 40;
		const y = 90 + r * 85;
		const on = lit(c);
		out[`c${r}${c}`] = rect(x, y, 112, 48, {
			tone: on ? 'accent' : 'error',
			fill: on ? 0.45 : 0.12,
			width: 1.5
		});
		for (let i = 1; i < 8; i++)
			out[`s${r}${c}${i}`] = segment(x + i * 14, y + 4, x + i * 14, y + 44, {
				width: 1,
				tone: 'error'
			});
		out[`n${r}${c}`] = nuc(x + 56, y + 24, 12, 6);
		out[`d${r}${c}`] = segment(x + 116, y - 2, x + 116, y + 50, { width: 4, tone: 'ink' });
		if (r < 2 && c < 4)
			out[`b${r}${c}`] = polygon(
				[
					x + 90,
					y + 48,
					x + 112,
					y + 48,
					x + 145 + (r % 2 ? -40 : 40),
					y + 85,
					x + 120 + (r % 2 ? -40 : 40),
					y + 85
				],
				{ tone: on ? 'accent' : 'error', fill: on ? 0.35 : 0.1, width: 1.5 }
			);
	});
	return out;
}

function cardiacStatic(): Entities {
	return {
		...cardiac(-1),
		dL: T(400, 355, 'dark bands where cells join: intercalated discs', 15, { tone: 'ink' }),
		f1: T(400, 382, 'branched, striped cells, usually one central nucleus', 15, { bold: false }),
		f2: T(400, 406, 'only in the heart; involuntary', 15, { bold: false, tone: 'accent' })
	};
}

function spreadLive(v: number) {
	const s = Math.max(0, Math.min(4, Math.round(v)));
	return {
		scene: {
			entities: {
				...cardiac(s),
				src: T(60, 40, 'signal starts here →', 15, { anchor: 'start', tone: 'accent' }),
				dL: T(400, 380, 'Gap junctions in the discs pass the signal cell to cell', 16, {
					tone: 'accent'
				}),
				f2: T(400, 406, s === 4 ? 'every cell contracts together' : 'spreading…', 15, {
					bold: false
				})
			}
		},
		metrics: { type: 'cardiac', control: `${(s + 1) * 3} of 15 cells` }
	};
}

// ── Step 7: compare ─────────────────────────────────────────────────────────
function compare(): Entities {
	return {
		t: table(
			30,
			50,
			[
				['', 'Skeletal', 'Smooth', 'Cardiac'],
				['shape', 'long cylinders', 'spindles', 'branched'],
				['stripes', 'yes', 'no', 'yes'],
				['nuclei', 'many, at the edge', 'one, central', 'usually one, central'],
				['control', 'voluntary', 'involuntary', 'involuntary'],
				['where', 'on bones', 'gut, vessels', 'heart only'],
				['tires?', 'yes, quickly', 'slowly', 'beats for life']
			],
			{ colW: [120, 200, 200, 220], rowH: 46, header: true, size: 16 }
		),
		line: T(400, 400, 'Same job, shortening, done three ways', 17, { tone: 'accent' })
	};
}

// ── Steps 8–9: the neuron ───────────────────────────────────────────────────
function neuronScene(impulse: number): Entities {
	return {
		n: neuron(400, 200, 'motor', { s: 1.15, labels: true, impulse, arrow: false }),
		cap: T(
			400,
			370,
			impulse < 0.5
				? 'Dendrites receive; the cell body keeps it alive; the axon carries the signal away'
				: 'The impulse runs along the axon to the endings, then to the next cell',
			15,
			{ bold: false }
		),
		cap2: T(400, 396, impulse < 0.5 ? 'a motor neuron' : 'up to about 120 metres per second', 15, {
			tone: 'accent'
		})
	};
}

// ── Step 10: neuroglia ──────────────────────────────────────────────────────
function glia(): Entities {
	const out: Entities = {
		n: neuron(400, 200, 'motor', {
			labels: ['myelin', 'cellBody'],
			highlight: 'myelin',
			highlightTone: 'teal'
		}),
		cap: T(400, 380, 'Glial cells: more than half the volume of nervous tissue', 16, {
			tone: 'teal'
		}),
		cap2: T(400, 405, 'They support, feed and protect neurons; some wrap axons in myelin', 15, {
			bold: false
		})
	};
	[
		[140, 315],
		[300, 320],
		[470, 315],
		[640, 320],
		[90, 70],
		[720, 70]
	].forEach(([x, y], i) => {
		out[`g${i}`] = circle(x!, y!, 12, { tone: 'teal', filled: true });
		for (let k = 0; k < 6; k++) {
			const a = (k / 6) * Math.PI * 2;
			out[`g${i}a${k}`] = segment(
				r1(x! + 12 * Math.cos(a)),
				r1(y! + 12 * Math.sin(a)),
				r1(x! + 24 * Math.cos(a)),
				r1(y! + 24 * Math.sin(a)),
				{ width: 2, tone: 'teal' }
			);
		}
	});
	return out;
}

// ── Step 11: recap ──────────────────────────────────────────────────────────
function recapTable(): Entities {
	return {
		t: table(
			40,
			60,
			[
				['Tissue', 'Key feature', 'Control'],
				['skeletal muscle', 'striped, many nuclei, on bones', 'voluntary'],
				['smooth muscle', 'spindles, no stripes', 'involuntary'],
				['cardiac muscle', 'branched, intercalated discs', 'involuntary'],
				['neurons', 'excitable; carry impulses', '—'],
				['neuroglia', 'support neurons; over half the volume', '—']
			],
			{ colW: [190, 370, 160], rowH: 48, header: true, size: 15 }
		),
		line: T(
			400,
			380,
			'With epithelial and connective tissue: the four tissues of every organ',
			16,
			{
				tone: 'accent'
			}
		)
	};
}

const lesson: LessonInput = {
	id: 'muscle-and-nervous-tissue',
	title: 'Tissues II: muscle and nerve',
	summary:
		'You can move your finger at will but cannot will your heart to stop. Three kinds of muscle tissue, built differently and controlled differently, and the nerve tissue that signals to them.',
	level: 'intermediate',
	minutes: 9,
	version: 1,
	requires: ['epithelial-and-connective-tissue'],
	metrics: [
		{ key: 'type', label: 'Tissue' },
		{ key: 'control', label: 'Control' }
	],
	goals: [
		{ text: 'Describe skeletal muscle and why it is voluntary', step: 3 },
		{ text: 'Describe smooth muscle and where it is found', step: 4 },
		{ text: 'Explain how intercalated discs make the heart contract as one', step: 6 },
		{ text: 'Label a neuron and describe what neuroglia do', step: 10 }
	],
	steps: [
		{
			short: 'Finger and heart',
			chapter: 'problem',
			title: 'Why can’t you stop your own heart?',
			body: [
				'Decide to bend your finger, and it bends. Decide to stop your heart for a second, and nothing happens: it keeps beating, about 60 to 100 times a minute at rest.',
				'Both are made of muscle. Why does one obey you and the other ignore you completely?'
			],
			changes: ['+ an arm bending at the elbow', '+ a heart'],
			metrics: { type: 'muscle', control: '?' },
			scene: { entities: opening() }
		},
		{
			short: 'Muscle pulls',
			chapter: 'explore',
			title: 'Every muscle does one thing: shorten',
			body: [
				'A muscle is made of long cells called <b>muscle fibres</b>, packed with fine threads (<b>myofibrils</b>). When stimulated, the fibres <b>contract</b> (shorten), then <b>relax</b>. A muscle can pull but never push. Move the slider to bend the elbow.',
				'That is why muscles work in pairs: the biceps bends the elbow, the triceps straightens it. Muscle tissue comes in three kinds: <b>skeletal</b>, <b>smooth</b> and <b>cardiac</b>.'
			],
			changes: ['− heart', '+ an arm with biceps and triceps', '+ slider: elbow angle'],
			metrics: armLive(90).metrics,
			interact: {
				kind: 'slider',
				controls: [
					{ key: 'angle', label: 'Elbow bend (°)', min: 10, max: 140, step: 10, value: 90 }
				]
			},
			scene: armLive(90).scene,
			live: (v) => armLive(Number(v.angle))
		},
		{
			short: 'Skeletal muscle',
			chapter: 'explore',
			title: 'Skeletal muscle: striped and under your command',
			body: [
				'Under a microscope, <b>skeletal muscle</b> fibres are long, unbranched cylinders with light and dark <b>stripes</b> across them (<b>striated</b>). Each fibre is formed from many cells fused together, so it has <b>many nuclei</b>, pushed to its edges.',
				'Fibres lie side by side in bundles, wrapped in a sheath of connective tissue, and tendons tie the muscle to bone. A skeletal muscle contracts only when a nerve from your brain or spinal cord tells it to: it is <b>voluntary</b>.'
			],
			changes: ['− arm', '+ three skeletal muscle fibres in a sheath'],
			metrics: { type: 'skeletal', control: 'voluntary' },
			scene: { entities: skeletal() }
		},
		{
			short: 'Smooth muscle',
			chapter: 'explore',
			title: 'Smooth muscle: slow, steady and automatic',
			body: [
				'<b>Smooth muscle</b> cells are spindle-shaped, tapering at both ends, with <b>one central nucleus</b> and <b>no stripes</b>. Cell junctions hold them together in sheets.',
				'They form the walls of the stomach, intestine, blood vessels, bladder and uterus. They contract slowly and can stay contracted for a long time. You cannot make them contract by thinking about it: they are <b>involuntary</b>.'
			],
			callout: {
				kind: 'tip',
				text: 'Smooth does not mean weak. The smooth muscle of the uterus produces the powerful contractions of childbirth.'
			},
			changes: ['− skeletal fibres', '+ sheets of spindle-shaped smooth muscle cells'],
			metrics: { type: 'smooth', control: 'involuntary' },
			scene: { entities: smooth() }
		},
		{
			short: 'Cardiac muscle',
			chapter: 'explore',
			title: 'Cardiac muscle: striped, branched and joined',
			body: [
				'<b>Cardiac muscle</b> is found only in the heart. Like skeletal muscle it is striped; like smooth muscle it is involuntary and its cells usually have one central nucleus.',
				'Its cells <b>branch</b> and join end to end into a network. Where two cells meet, their membranes are fused into dark bands called <b>intercalated discs</b>.'
			],
			changes: [
				'− smooth muscle',
				'+ a branching network of cardiac muscle cells',
				'+ intercalated discs'
			],
			metrics: { type: 'cardiac', control: 'involuntary' },
			scene: { entities: cardiacStatic() }
		},
		{
			short: 'Beating as one',
			chapter: 'derive',
			title: 'The heart sets its own beat',
			body: [
				'The intercalated discs contain <b>gap junctions</b>, tiny tunnels between neighbouring cells. When one cell is stimulated, the signal passes straight into the next, so the whole network <b>contracts as one unit</b>. Move the slider to spread the signal.',
				'The signal starts inside the heart itself, in a small patch of special muscle, the <b>pacemaker</b>. Nerves from the brain only speed the beat up or slow it down. That answers the opening: no command from you starts or stops it.'
			],
			callout: {
				kind: 'insight',
				text: 'How do we know? A transplanted heart has had all its nerves cut, yet it beats in its new owner with no nerve connection at all.'
			},
			changes: [
				'~ cardiac cells light up as the signal spreads',
				'+ slider: how far it has spread'
			],
			metrics: spreadLive(4).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 'spread', label: 'Signal spread', min: 0, max: 4, step: 1, value: 4 }]
			},
			scene: spreadLive(4).scene,
			live: (v) => spreadLive(Number(v.spread))
		},
		{
			short: 'Three muscles',
			chapter: 'insight',
			title: 'Three muscles compared',
			body: [
				'Skeletal muscle is fast and powerful but tires. Smooth muscle is slow and tireless. Cardiac muscle beats roughly 100,000 times a day for a whole life, resting only for a split second between beats.',
				'Stripes go with fast, strong contraction; branching and gap junctions go with acting as one; voluntary control goes with being wired to nerves you command.'
			],
			changes: ['− cardiac network', '+ a table of the three muscle types'],
			metrics: { type: 'three muscles', control: 'one voluntary' },
			scene: { entities: compare() }
		},
		{
			short: 'The neuron',
			chapter: 'explore',
			title: 'Neural tissue: cells built to signal',
			body: [
				'The fourth tissue is <b>neural tissue</b>. Its signalling cells are <b>neurons</b>: <b>dendrites</b> receive signals, the <b>cell body</b> holds the nucleus, and a long <b>axon</b> carries the signal away, often wrapped in a fatty <b>myelin sheath</b>.',
				'Neurons are <b>excitable</b>: when stimulated enough, they produce an electrical signal. A single axon can be about a metre long, from your spinal cord to your toes.'
			],
			callout: {
				kind: 'warn',
				text: 'The idea that we use only 10% of our brain is a myth. Scans show activity across the whole brain over a day, and damage to almost any part causes problems.'
			},
			changes: ['− table', '+ a motor neuron, labelled'],
			metrics: { type: 'neural', control: 'signals' },
			scene: { entities: neuronScene(0) }
		},
		{
			short: 'The impulse',
			chapter: 'explore',
			title: 'An electrical signal runs along the membrane',
			body: [
				'A stimulated neuron produces an electrical disturbance, the <b>nerve impulse</b>, that sweeps along its membrane to the axon endings. In the fastest, myelinated axons it travels at up to about 120 metres per second.',
				'At the endings it triggers the next cell: another neuron, a gland, or a skeletal muscle fibre, which then contracts. That is the wire between your decision and your finger, and it is missing between your decision and your heart.'
			],
			changes: ['~ the impulse runs along the axon'],
			metrics: { type: 'neural', control: 'impulse' },
			scene: { entities: neuronScene(1) }
		},
		{
			short: 'Neuroglia',
			chapter: 'insight',
			title: 'Neurons have a support crew',
			body: [
				'Neurons do not work alone. Around them are <b>neuroglia</b> (glial cells, from the Greek for “glue”), which make up more than half the volume of neural tissue.',
				'They hold neurons in place, supply them, clear away debris, and some wrap axons in the <b>myelin sheath</b> that speeds up the impulse. In multiple sclerosis, myelin is damaged, and signals slow or fail.'
			],
			changes: ['~ myelin highlighted', '+ glial cells around the neuron'],
			metrics: { type: 'neuroglia', control: 'support' },
			scene: { entities: glia() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>Muscle fibres contract and relax; muscles only pull.</li><li><b>Skeletal:</b> striped, many nuclei, on bones, <b>voluntary</b>. <b>Smooth:</b> spindles, no stripes, in organ walls, involuntary.</li><li><b>Cardiac:</b> striped, branched, joined by <b>intercalated discs</b> with gap junctions, so the heart contracts as one; its own pacemaker sets the beat.</li><li><b>Neurons</b> carry impulses; <b>neuroglia</b> support them and make myelin.</li></ul>',
				'Exam words: myofibrils, striated, unstriated, voluntary, involuntary, intercalated discs, neuron, dendrite, axon, myelin, neuroglia. A pacemaker device helps when the heart’s own pacemaker or wiring fails.'
			],
			callout: {
				kind: 'next',
				text: 'Next: a headless cockroach can live for about a week. How is that possible?'
			},
			changes: ['− neuron', '+ a revision table of muscle and nerve'],
			metrics: { type: 'muscle and nerve', control: 'voluntary or not' },
			scene: { entities: recapTable() }
		}
	],
	quiz: [
		{
			kind: 'choice',
			question:
				'Food moves along your intestine without you thinking about it. Which tissue does this?',
			choices: [
				{ text: 'Skeletal muscle' },
				{ text: 'Smooth muscle', correct: true },
				{ text: 'Cardiac muscle' },
				{ text: 'Dense connective tissue' }
			],
			explain: 'The gut wall is smooth muscle, which contracts on its own: it is involuntary.'
		},
		{
			kind: 'choice',
			question: 'What lets all the cells of the heart contract together?',
			choices: [
				{ text: 'Each cell receives its own nerve from the brain' },
				{
					text: 'Gap junctions in the intercalated discs pass the signal from cell to cell',
					correct: true
				},
				{ text: 'The heart is one single giant cell' }
			],
			explain:
				'Intercalated discs couple neighbouring cardiac cells electrically, so a signal from the pacemaker spreads through the whole network.'
		},
		{
			kind: 'choice',
			question:
				'Under a microscope you see long striped fibres, each with many nuclei at the edge. What is it?',
			choices: [
				{ text: 'Cardiac muscle' },
				{ text: 'Smooth muscle' },
				{ text: 'Nervous tissue' },
				{ text: 'Skeletal muscle', correct: true }
			],
			explain:
				'Many peripheral nuclei in long unbranched striped fibres is the signature of skeletal muscle.'
		},
		{
			kind: 'choice',
			question: 'Which statement about neuroglia is correct?',
			choices: [
				{ text: 'They carry all the nerve impulses' },
				{ text: 'They are rare, a few per neuron' },
				{
					text: 'They support neurons and make up over half the volume of neural tissue',
					correct: true
				}
			],
			explain:
				'Glial cells do not carry impulses like neurons; they support, protect and insulate them, and they are very numerous.'
		}
	]
};

export default lesson;
