import type { Entity } from '@dfs/engine';
import { synapse } from '@dfs/kit-bio-2d';
import {
	arc,
	circle,
	panel,
	plot,
	polygon,
	rect,
	segment,
	table,
	text,
	type Frame
} from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Course map: curriculum/zoology/README.md, module 07, `synapses`.
 * Facts: NCERT Class 11 ch. 21 (electrical synapses: membranes very close,
 * current flows directly, faster, rare in our system; chemical synapses:
 * synaptic cleft, vesicles fuse and release neurotransmitter, which binds
 * receptors and opens ion channels; the new potential may be excitatory or
 * inhibitory). Campbell Biology: Ca²⁺ entry triggers vesicle fusion;
 * acetylcholinesterase breaks down acetylcholine; reuptake. Guyton & Hall:
 * synaptic delay about 0.5 ms; cleft about 20–30 nm. Caffeine is an
 * adenosine-receptor antagonist; adenosine builds up in the brain during
 * waking (a "sleep pressure" signal); caffeine half-life in healthy adults
 * averages about 5 hours and varies widely.
 *
 * The coffee cup, the gap-junction picture, the summing neuron, the
 * adenosine curve and the receptor close-up are built from generic shapes;
 * the chemical synapse is the bio kit's `synapse`.
 */

type Entities = Record<string, Entity>;

// ── Step 1 ──────────────────────────────────────────────────────────────────
function opening(): Entities {
	return {
		cup: polygon([90, 170, 230, 170, 215, 330, 105, 330], {
			tone: 'accent',
			fill: 0.25,
			width: 2.5
		}),
		coffee: polygon([94, 190, 226, 190, 224, 205, 96, 205], {
			tone: 'accent',
			fill: 0.6,
			width: 0
		}),
		handle: arc(232, 240, 32, 90, -90, { tone: 'accent' }),
		st1: arc(130, 150, 12, 180, 0, { tone: 'muted' }),
		st2: arc(160, 140, 12, 180, 0, { tone: 'muted' }),
		st3: arc(190, 150, 12, 180, 0, { tone: 'muted' }),
		cupT: text(160, 370, 'one cup of coffee', { size: 16 }),
		s: synapse(560, 225, { s: 0.6, release: 0 }),
		q: text(560, 105, '?', { size: 40, tone: 'unknown' }),
		sT: text(560, 340, 'where one neuron meets the next', { size: 16 }),
		sT2: text(560, 365, 'is where caffeine acts', { size: 16, bold: false })
	};
}

// ── Step 2: electrical vs chemical ─────────────────────────────────────────
function twoKinds(): Entities {
	const out: Entities = {
		e1: rect(40, 160, 140, 90, { tone: 'given', fill: 0.25, width: 2 }),
		e2: rect(186, 160, 140, 90, { tone: 'given', fill: 0.25, width: 2 }),
		eA: segment(80, 205, 290, 205, { arrow: 'end', width: 3, tone: 'accent' }),
		eT: text(183, 120, 'electrical synapse', { size: 18 }),
		eT1: text(183, 290, 'membranes almost touch:', { size: 15, bold: false }),
		eT2: text(183, 314, 'current flows straight through', { size: 15, bold: false }),
		eT3: text(183, 338, 'fastest, but rare in us', { size: 15, bold: false }),
		s: synapse(590, 205, { s: 0.55, release: 0.6 }),
		cT: text(590, 120, 'chemical synapse', { size: 18 }),
		cT1: text(590, 290, 'a gap: a chemical carries', { size: 15, bold: false }),
		cT2: text(590, 314, 'the message across', { size: 15, bold: false }),
		cT3: text(590, 338, 'the common kind', { size: 15, bold: false })
	};
	[175, 195, 215, 235].forEach(
		(y, i) => (out[`gj${i}`] = rect(178, y - 6, 16, 10, { tone: 'teal', fill: 0.7, width: 1 }))
	);
	return out;
}

// ── Step 5: adding up the inputs ───────────────────────────────────────────
const INPUTS: [number, number, boolean][] = [
	[120, 140, true],
	[170, 160, true],
	[225, 180, true],
	[280, 200, false],
	[330, 220, false]
];

function summing(inhibOn: boolean) {
	const fires = !inhibOn;
	const out: Entities = {
		body: circle(500, 225, 62, { tone: 'given', filled: true }),
		nuc: circle(500, 225, 18, { tone: 'unknown', filled: true }),
		axon: segment(562, 225, 760, 225, { width: 7, tone: 'given' }),
		out: text(665, 195, fires ? 'fires an impulse' : 'stays silent', {
			size: 17,
			tone: fires ? 'accent' : 'muted'
		}),
		sum: panel(
			460,
			305,
			310,
			[
				'3 excitatory inputs: +',
				inhibOn ? '2 inhibitory inputs: −' : 'inhibitory inputs: off',
				fires ? 'Total reaches threshold' : 'Total stays below'
			],
			{ size: 16, lineH: 30, highlight: 2 }
		),
		exT: text(230, 85, 'excitatory (+): pushes towards firing', { size: 15, tone: 'error' }),
		inT: text(230, 368, 'inhibitory (−): pulls away from firing', { size: 15, tone: 'blue' })
	};
	if (fires) out.imp = circle(720, 225, 9, { tone: 'accent', filled: true });
	INPUTS.forEach(([y, deg, ex], i) => {
		const on = ex || inhibOn;
		const a = (deg * Math.PI) / 180;
		const kx = 500 + 80 * Math.cos(a);
		const ky = 225 - 80 * Math.sin(a);
		out[`in${i}`] = segment(60, y, kx - 11, ky, { width: 4, tone: on ? 'given' : 'muted' });
		out[`kn${i}`] = circle(kx, ky, 11, { tone: ex ? 'error' : 'blue', filled: on });
		out[`sg${i}`] = text(40, y, ex ? '+' : '−', { size: 20, tone: ex ? 'error' : 'blue' });
	});
	return {
		scene: { entities: out },
		metrics: { delay: 'about 0.5 ms', fires: fires ? 'yes' : 'no' }
	};
}

// ── Step 6: clearing the gap ───────────────────────────────────────────────
function clearing(): Entities {
	return {
		s: synapse(400, 190, { s: 0.85, release: 1, labels: ['neurotransmitter'] }),
		// Own receptors callout: the kit's sits on top of 'neurotransmitter' at this scale.
		rcT: text(608, 62, 'receptors', { size: 14, anchor: 'start', bold: false }),
		rcP: segment(604, 62, 428, 139, { width: 1.2, tone: 'muted' }),
		re: arc(365, 272, 35, 0, -180, { tone: 'result', arrow: true }),
		reT: text(250, 345, 'taken back up (reuptake)', { size: 15, tone: 'result' }),
		enT: text(560, 345, 'or broken down by an enzyme', { size: 15, tone: 'accent' }),
		en2: text(560, 370, 'acetylcholine → acetylcholinesterase', { size: 15, bold: false }),
		why: text(400, 410, 'Clear the gap, or the signal never stops.', { size: 17 })
	};
}

// ── Step 8: sleep pressure ─────────────────────────────────────────────────
const G: Frame = { x: 90, y: 90, w: 620, h: 230, xmin: 0, xmax: 24, ymin: 0, ymax: 1 };
const gx = (h: number) => G.x + (h / 24) * G.w;
function pressure(h: number): number {
	if (h <= 16) return 0.1 + (0.75 * h) / 16; // awake 7 am to 11 pm
	return 0.85 - (0.75 * (h - 16)) / 8; // asleep 11 pm to 7 am
}
function sleepPressure(): Entities {
	const pts: number[] = [];
	for (let i = 0; i <= 48; i++) pts.push(i / 2, pressure(i / 2));
	return {
		yax: segment(G.x, G.y - 10, G.x, G.y + G.h, { width: 2, tone: 'ink' }),
		xax: segment(G.x, G.y + G.h, G.x + G.w, G.y + G.h, { width: 2, tone: 'ink' }),
		yT: text(G.x, G.y - 28, 'adenosine in the brain (sleep pressure, simplified)', {
			size: 15,
			anchor: 'start'
		}),
		night: rect(gx(16), G.y, gx(24) - gx(16), G.h, { tone: 'blue', fill: 0.1, width: 0 }),
		nT: text((gx(16) + gx(24)) / 2, G.y + 20, 'asleep', { size: 15, tone: 'blue' }),
		dT: text(gx(8), G.y + 20, 'awake', { size: 15, tone: 'given' }),
		c: plot(G, pts, { tone: 'accent', width: 3 }),
		t0: text(gx(0), G.y + G.h + 22, '7 am', { size: 14 }),
		t1: text(gx(8), G.y + G.h + 22, '3 pm', { size: 14 }),
		t2: text(gx(16), G.y + G.h + 22, '11 pm', { size: 14 }),
		t3: text(gx(24), G.y + G.h + 22, '7 am', { size: 14 }),
		foot: text(400, 395, 'Adenosine binds receptors on wake-promoting neurons and slows them', {
			size: 16,
			bold: false
		})
	};
}

// ── Step 9: caffeine in the receptor ───────────────────────────────────────
function receptors(coffee: boolean) {
	const out: Entities = {
		mem: rect(60, 290, 680, 16, { tone: 'given', fill: 0.35, width: 1.5 }),
		memT: text(400, 330, 'membrane of a wake-promoting neuron', { size: 15, tone: 'muted' }),
		head: text(400, 60, coffee ? 'With caffeine' : 'Without caffeine', { size: 20 })
	};
	const xs = [170, 320, 480, 630];
	xs.forEach((x, i) => {
		out[`r${i}`] = polygon(
			[
				x - 34,
				250,
				x - 34,
				290,
				x + 34,
				290,
				x + 34,
				250,
				x + 18,
				250,
				x + 18,
				272,
				x - 18,
				272,
				x - 18,
				250
			],
			{
				tone: 'teal',
				fill: 0.5,
				width: 2
			}
		);
		// the molecule sitting in each receptor's pocket
		out[`m${i}`] = circle(x, 258, 15, { tone: coffee ? 'accent' : 'given', filled: true });
		out[`mt${i}`] = text(x, 258, coffee ? 'C' : 'A', {
			size: 15,
			tone: coffee ? 'accent' : 'given'
		});
	});
	if (coffee)
		[245, 400, 555].forEach((x, i) => {
			out[`fa${i}`] = circle(x, 175, 15, { tone: 'given', filled: true });
			out[`fat${i}`] = text(x, 175, 'A', { size: 15, tone: 'given' });
		});
	out.key = text(60, 385, 'A = adenosine (fits and switches the receptor on)', {
		size: 15,
		anchor: 'start',
		tone: 'given'
	});
	out.key2 = text(60, 410, 'C = caffeine (fits but does not switch it on)', {
		size: 15,
		anchor: 'start',
		tone: 'accent'
	});
	out.res = text(
		400,
		105,
		coffee
			? 'Receptors blocked: the neuron keeps you alert'
			: 'Receptors switched on: the neuron slows, you feel sleepy',
		{
			size: 16,
			tone: coffee ? 'accent' : 'muted'
		}
	);
	return {
		scene: { entities: out },
		metrics: { delay: 'about 0.5 ms', fires: coffee ? 'alert' : 'sleepy' }
	};
}

// ── Step 10: drugs ─────────────────────────────────────────────────────────
function drugs(): Entities {
	return {
		t: table(
			40,
			60,
			[
				['Substance', 'What it does at the synapse'],
				['caffeine', 'blocks adenosine receptors'],
				['nicotine', 'mimics acetylcholine at some of its receptors'],
				['curare (arrow poison)', 'blocks acetylcholine receptors on muscle'],
				['botulinum toxin', 'stops acetylcholine being released'],
				['some antidepressants', 'slow the reuptake of serotonin'],
				['nerve agents, some insecticides', 'block acetylcholinesterase']
			],
			{ colW: [270, 450], rowH: 46, size: 16 }
		)
	};
}

// ── Step 11: recap ─────────────────────────────────────────────────────────
function recap(): Entities {
	return {
		s: synapse(400, 215, { labels: true, release: 1, arrow: true }),
		foot: text(
			400,
			415,
			'impulse → vesicles release transmitter → binds receptors → new impulse (or not)',
			{ size: 15, bold: false }
		)
	};
}

const lesson: LessonInput = {
	id: 'synapses',
	title: 'Synapses: how caffeine keeps you awake',
	summary:
		'Why does coffee keep you awake? Look inside the gap between two neurons, where a chemical carries the message, and where caffeine, nicotine and many medicines do their work.',
	level: 'intermediate',
	minutes: 10,
	version: 1,
	requires: ['the-nerve-impulse'],
	metrics: [
		{ key: 'delay', label: 'Delay at a synapse' },
		{ key: 'fires', label: 'Next neuron' }
	],
	goals: [
		{ text: 'Compare electrical and chemical synapses', step: 2 },
		{ text: 'Describe how a neurotransmitter carries a signal across the cleft', step: 4 },
		{ text: 'Explain excitatory and inhibitory inputs and how they add up', step: 5 },
		{ text: 'Explain how caffeine and other drugs act at synapses', step: 9 }
	],
	steps: [
		{
			short: 'Why coffee works',
			chapter: 'problem',
			title: 'How does a cup of coffee keep you awake?',
			body: [
				'By late afternoon you feel heavy-eyed. A cup of coffee and, twenty minutes or so later, you feel sharper. Caffeine has not added energy to your body: it has <b>blocked a message</b>.',
				'That message is passed where one neuron meets the next, at a junction called a <b>synapse</b>. To see what caffeine blocks, look inside one.'
			],
			changes: ['+ a cup of coffee', '+ a synapse, with a “?”'],
			metrics: { delay: '?', fires: '?' },
			scene: { entities: opening() }
		},
		{
			short: 'Two kinds',
			chapter: 'explore',
			title: 'Wire or chemical?',
			body: [
				'At an <b>electrical synapse</b>, the two cell membranes almost touch and are joined by tiny channels. Current flows straight through, very fast. These are rare in our nervous system.',
				'Most synapses are <b>chemical</b>. A narrow fluid-filled gap, the <b>synaptic cleft</b> (about 20–30 nm, far narrower than a hair), separates the cells. The impulse cannot jump it; a chemical messenger must carry it across.'
			],
			changes: [
				'− coffee',
				'+ an electrical synapse on the left',
				'~ the chemical synapse moves right'
			],
			metrics: { delay: '?', fires: '?' },
			scene: { entities: twoKinds() }
		},
		{
			short: 'Inside the knob',
			chapter: 'explore',
			title: 'The parts of a chemical synapse',
			body: [
				'The axon ends in a swelling, the <b>synaptic knob</b>. It is packed with <b>vesicles</b>, tiny bubbles of membrane, each full of a <b>neurotransmitter</b> (a chemical messenger), plus mitochondria to power the work.',
				'Across the cleft, the next neuron’s membrane carries <b>receptors</b>: proteins shaped to bind that one neurotransmitter.'
			],
			callout: {
				kind: 'concept',
				text: 'The knob’s side is called <b>pre</b>synaptic (before the synapse); the next neuron is <b>post</b>synaptic (after it).'
			},
			changes: ['− electrical synapse', '~ the chemical synapse fills the stage, labelled'],
			metrics: { delay: '?', fires: '?' },
			scene: { entities: { s: synapse(400, 225, { labels: true, release: 0 }) } }
		},
		{
			short: 'Crossing the gap',
			chapter: 'explore',
			title: 'From electrical to chemical and back',
			body: [
				'An impulse reaches the knob. Calcium ions flow in, and vesicles move to the membrane, fuse with it and <b>spill their neurotransmitter</b> into the cleft.',
				'The neurotransmitter diffuses across and <b>binds the receptors</b>. That opens ion channels in the next neuron, changing its voltage. A common neurotransmitter is <b>acetylcholine</b>, the same one that tells skeletal muscles to contract.'
			],
			callout: {
				kind: 'insight',
				text: 'The chemical step costs time: about half a millisecond per synapse. A reflex with few synapses is fast; a thought crossing thousands is slower.'
			},
			changes: [
				'~ a vesicle fuses; neurotransmitter crosses the gap and binds',
				'+ arrows show the direction'
			],
			metrics: { delay: 'about 0.5 ms', fires: '?' },
			scene: {
				entities: {
					s: synapse(400, 225, {
						labels: ['vesicles', 'neurotransmitter', 'receptors', 'gap'],
						release: 1,
						arrow: true
					})
				}
			}
		},
		{
			short: 'Go or stop',
			chapter: 'insight',
			title: 'Some synapses say “go”, others say “stop”',
			body: [
				'Not every synapse excites. At an <b>excitatory</b> synapse, the transmitter lets positive ions in and nudges the next neuron towards threshold. At an <b>inhibitory</b> synapse, it pushes the voltage further from threshold.',
				'One neuron may receive thousands of synapses. It <b>adds them up</b>, and fires only if the total reaches threshold. Switch the inhibitory inputs on and off.'
			],
			interact: {
				kind: 'toggle',
				key: 'inh',
				label: 'Inhibitory inputs',
				value: 'off',
				options: [
					{ value: 'off', label: 'Off' },
					{ value: 'on', label: 'On' }
				]
			},
			changes: ['− synapse', '+ a neuron receiving five inputs (+ and −)', '+ a running total'],
			metrics: summing(false).metrics,
			scene: summing(false).scene,
			live: (v) => summing(String(v.inh) === 'on')
		},
		{
			short: 'Clearing the gap',
			chapter: 'derive',
			title: 'Why the gap must be cleared',
			body: [
				'If the transmitter stayed bound, the next neuron would be stimulated over and over. So it is removed within milliseconds. Some is <b>taken back</b> into the knob to be reused (<b>reuptake</b>).',
				'Acetylcholine is broken down instead, by an enzyme in the cleft called <b>acetylcholinesterase</b> (<i>-ase</i> marks an enzyme).'
			],
			callout: {
				kind: 'warn',
				text: 'Nerve agents and some insecticides block acetylcholinesterase. Acetylcholine lingers, and muscles, including the breathing muscles, cannot relax.'
			},
			changes: [
				'− summing neuron',
				'+ synapse with transmitter bound',
				'+ arrow: reuptake',
				'+ note: enzyme breakdown'
			],
			metrics: { delay: 'about 0.5 ms', fires: '?' },
			scene: { entities: clearing() }
		},
		{
			short: 'One way only',
			chapter: 'insight',
			title: 'Why signals cross in one direction',
			body: [
				'Only the knob holds vesicles of transmitter, and only the next neuron carries the receptors. So a chemical synapse works <b>one way</b>, like a valve.',
				'This is what lets the nervous system route signals: from sense organs inwards, and from the brain out to muscles, never backwards along the same path.'
			],
			changes: ['~ synapse highlights vesicles and receptors', '+ direction arrows'],
			metrics: { delay: 'about 0.5 ms', fires: '?' },
			scene: {
				entities: {
					s: synapse(400, 225, {
						labels: ['vesicles', 'receptors'],
						highlight: ['vesicles', 'receptors', 'direction'],
						release: 1,
						arrow: true
					})
				}
			}
		},
		{
			short: 'Sleep pressure',
			chapter: 'explore',
			title: 'Adenosine: the “time for bed” signal',
			body: [
				'While you are awake, busy brain cells use energy, and a substance called <b>adenosine</b> builds up around them. It binds <b>adenosine receptors</b> on neurons that keep you alert, and slows them down.',
				'The longer you stay awake, the more adenosine, and the sleepier you feel. Sleep clears it again. Researchers call this rising urge <b>sleep pressure</b>.'
			],
			changes: ['− synapse', '+ graph of adenosine over one day and night'],
			metrics: { delay: 'about 0.5 ms', fires: 'slowed' },
			scene: { entities: sleepPressure() }
		},
		{
			short: 'Caffeine',
			chapter: 'insight',
			title: 'Caffeine sits in the lock without turning it',
			body: [
				'Caffeine’s molecule is shaped enough like adenosine to <b>fit the adenosine receptor</b>, but it does not switch it on. While caffeine fills the receptors, adenosine cannot bind, so the alert neurons keep going. Toggle the coffee.',
				'The adenosine is still there, waiting. When the caffeine wears off, the tiredness returns. In healthy adults, half the caffeine is gone in about 5 hours on average, though this varies widely between people.'
			],
			callout: {
				kind: 'tip',
				text: 'Because of that half-life, a cup at 5 pm can still leave about half its caffeine in you at 10 pm: one reason late coffee disturbs sleep.'
			},
			interact: {
				kind: 'toggle',
				key: 'coffee',
				label: 'Coffee',
				value: 'yes',
				options: [
					{ value: 'no', label: 'No coffee' },
					{ value: 'yes', label: 'Coffee' }
				]
			},
			changes: [
				'− graph',
				'+ adenosine receptors on a membrane',
				'~ caffeine fills most receptors'
			],
			metrics: receptors(true).metrics,
			scene: receptors(true).scene,
			live: (v) => receptors(String(v.coffee) !== 'no')
		},
		{
			short: 'Drugs at synapses',
			chapter: 'technique',
			title: 'Many drugs and poisons act here',
			body: [
				'Because every synapse depends on release, binding and clearing, a chemical can act at any of those steps. Some <b>mimic</b> a transmitter, some <b>block</b> its receptors, some stop it being <b>released</b> or <b>cleared</b>.',
				'That one idea explains medicines, poisons and everyday drugs alike.'
			],
			changes: ['− receptors', '+ table of substances and what they do'],
			metrics: { delay: 'about 0.5 ms', fires: '?' },
			scene: { entities: drugs() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li><b>Electrical synapses:</b> current passes directly; fast but rare in us. <b>Chemical synapses:</b> a cleft about 20–30 nm wide.</li><li>Impulse → Ca²⁺ in → vesicles release <b>neurotransmitter</b> (e.g. acetylcholine) → binds <b>receptors</b> → new potential.</li><li><b>Excitatory</b> or <b>inhibitory</b>; the next neuron adds up its inputs.</li><li>Transmitter is cleared by <b>reuptake</b> or by enzymes such as <b>acetylcholinesterase</b>; synapses work one way.</li><li><b>Caffeine</b> blocks adenosine receptors, hiding sleep pressure for a while.</li></ul>',
				'In real life: medicine labels that mention “receptors” or “reuptake” are describing a synapse.'
			],
			callout: {
				kind: 'next',
				text: 'Next: a map of the brain, and how we found out which part does what.'
			},
			changes: ['− table', '+ the full labelled synapse'],
			metrics: { delay: 'about 0.5 ms', fires: '?' },
			scene: { entities: recap() }
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'What actually crosses the synaptic cleft at a chemical synapse?',
			choices: [
				{ text: 'The electrical impulse jumps across' },
				{ text: 'Sodium ions flow straight from one neuron to the next' },
				{ text: 'Neurotransmitter molecules diffuse across', correct: true },
				{ text: 'Vesicles float across and burst on the next neuron' }
			],
			explain:
				'Vesicles release their neurotransmitter into the cleft, and the molecules diffuse across to bind receptors on the next neuron.'
		},
		{
			kind: 'choice',
			question:
				'A neuron receives strong excitatory input and equally strong inhibitory input at the same moment. What is most likely?',
			choices: [
				{ text: 'It fires twice' },
				{ text: 'It stays below threshold and does not fire', correct: true },
				{ text: 'It fires a smaller impulse' }
			],
			explain:
				'The neuron adds up its inputs; the inhibitory input cancels the push, and impulses are all or none, never smaller.'
		},
		{
			kind: 'choice',
			question: 'Why does a strong coffee not remove the need for sleep?',
			choices: [
				{ text: 'Caffeine destroys adenosine, but the body makes more' },
				{
					text: 'Caffeine blocks adenosine receptors, but adenosine keeps building up',
					correct: true
				},
				{ text: 'Caffeine gives energy that runs out after an hour' },
				{ text: 'Caffeine only works on muscles, not on the brain' }
			],
			explain:
				'Caffeine hides the signal by occupying the receptors; when it is cleared, the adenosine that built up binds and you feel tired.'
		},
		{
			kind: 'number',
			question:
				'Caffeine’s half-life in a person is 5 hours. They drink 200 mg at 2 pm. Roughly how many milligrams are left at midnight?',
			answer: 50,
			tolerance: 1,
			unit: 'mg',
			explain: '10 hours is two half-lives: $200 \\to 100 \\to 50$ mg.'
		}
	]
};

export default lesson;
