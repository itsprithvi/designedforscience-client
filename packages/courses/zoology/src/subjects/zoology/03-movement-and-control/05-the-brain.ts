import type { Entity, Tone } from '@dfs/engine';
import { chart, polygon, segment, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Course map: curriculum/zoology/README.md, module 03, `the-brain`.
 * The kit has no brain, so the side view (front of the head on the LEFT)
 * and the top view are built from polygons here. Nerve tissue is amber
 * (given); the part being discussed turns rust (accent).
 *
 * Facts: adult brain about 1.3–1.4 kg, about 2 % of body mass, uses about
 * 20 % of the body's energy at rest; about 86 billion neurons.
 * Self-tickling: Blakemore, Wolpert & Frith (1998, 1999, 2000): the
 * cerebellum predicts the touch from your own movement and the feeling is
 * damped; with a robot adding a delay of 100–300 ms between your movement
 * and the touch, it felt more ticklish the longer the delay. The meter in
 * step 8 shows that trend only (no values from the paper).
 */

type Entities = Record<string, Entity>;
type Part = 'cerebrum' | 'cerebellum' | 'stem';
const TISSUE: Tone = 'given';

function oval(cx: number, cy: number, rx: number, ry: number, n = 36): number[] {
	const out: number[] = [];
	for (let i = 0; i < n; i++) {
		const a = (i / n) * Math.PI * 2;
		out.push(cx + rx * Math.cos(a), cy + ry * Math.sin(a));
	}
	return out;
}

/** Cerebrum seen from the side: domed on top, flatter underneath. */
function dome(cx: number, cy: number, rx: number, up: number, down: number, n = 48): number[] {
	const out: number[] = [];
	for (let i = 0; i < n; i++) {
		const a = (i / n) * Math.PI * 2;
		const s = Math.sin(a);
		out.push(cx + rx * Math.cos(a), cy - (s > 0 ? up : down) * s);
	}
	return out;
}

const CX = 330;
const CY = 195;

/** The brain from the side, facing left. */
function brainSide(
	o: { hi?: Part[]; lobes?: boolean; labels?: boolean; dx?: number } = {}
): Entities {
	const dx = o.dx ?? 0;
	const t = (p: Part): Tone => (o.hi?.includes(p) ? 'accent' : TISSUE);
	const f = (p: Part) => (o.hi && !o.hi.includes(p) ? 0.12 : 0.35);
	const X = (pts: number[]) => pts.map((v, i) => (i % 2 ? v : v + dx));
	const out: Entities = {
		cerebellum: polygon(oval(CX + 150 + dx, CY + 95, 70, 42), {
			tone: t('cerebellum'),
			fill: f('cerebellum'),
			width: 2
		}),
		fol1: polygon(X([CX + 95, CY + 88, CX + 150, CY + 80, CX + 205, CY + 90]), {
			open: true,
			tone: t('cerebellum'),
			width: 1.4
		}),
		fol2: polygon(X([CX + 92, CY + 104, CX + 150, CY + 100, CX + 210, CY + 106]), {
			open: true,
			tone: t('cerebellum'),
			width: 1.4
		}),
		stem: polygon(
			X([
				CX + 52,
				CY + 55,
				CX + 92,
				CY + 55,
				CX + 100,
				CY + 140,
				CX + 92,
				CY + 215,
				CX + 66,
				CY + 215,
				CX + 62,
				CY + 140
			]),
			{
				tone: t('stem'),
				fill: f('stem'),
				width: 2
			}
		),
		cerebrum: polygon(X(dome(CX, CY, 200, 120, 70)), {
			tone: t('cerebrum'),
			fill: f('cerebrum'),
			width: 2.5
		})
	};
	if (o.lobes) {
		out.central = polygon(X([CX + 20, CY - 120, CX + 5, CY - 60, CX - 20, CY + 5]), {
			open: true,
			tone: 'ink',
			width: 2
		});
		out.lateral = polygon(X([CX - 140, CY + 30, CX - 60, CY + 15, CX + 60, CY - 5]), {
			open: true,
			tone: 'ink',
			width: 2
		});
		out.po = polygon(X([CX + 145, CY - 82, CX + 150, CY - 30, CX + 160, CY + 30]), {
			open: true,
			tone: 'ink',
			width: 1.6,
			dashed: true
		});
		out.lF = text(CX - 105 + dx, CY - 40, 'frontal', { size: 16 });
		out.lP = text(CX + 80 + dx, CY - 60, 'parietal', { size: 16 });
		out.lO = text(CX + 232 + dx, CY - 40, 'occipital', { size: 16, anchor: 'start' });
		out.lOL = segment(CX + 178 + dx, CY - 10, CX + 228 + dx, CY - 36, {
			tone: 'muted',
			width: 1.2
		});
		out.lT = text(CX - 30 + dx, CY + 45, 'temporal', { size: 16 });
	}
	if (o.labels) {
		out.nCb = text(CX + 228 + dx, CY + 140, 'cerebellum', { size: 16, anchor: 'start' });
		out.nCbL = segment(CX + 195 + dx, CY + 120, CX + 225 + dx, CY + 134, {
			tone: 'muted',
			width: 1.2
		});
		out.nSt = text(CX + 20 + dx, CY + 190, 'brainstem', { size: 16, anchor: 'end' });
		out.nStL = segment(CX + 24 + dx, CY + 185, CX + 62 + dx, CY + 170, {
			tone: 'muted',
			width: 1.2
		});
		out.nCr = text(CX + dx, CY - 145, 'cerebrum', { size: 16 });
	}
	out.front = text(CX - 230 + dx, CY + 85, '← front', { size: 15, tone: 'muted', bold: false });
	return out;
}

// ── Step 1: the puzzle ────────────────────────────────────────────────────
function meter(x: number, level: number, id: string): Entities {
	return {
		[`${id}box`]: polygon([x - 22, 330, x + 22, 330, x + 22, 150, x - 22, 150], {
			tone: 'muted',
			fill: 0,
			width: 2
		}),
		[`${id}lev`]: polygon(
			[x - 20, 328, x + 20, 328, x + 20, 328 - 176 * level, x - 20, 328 - 176 * level],
			{
				tone: 'accent',
				fill: 0.6,
				width: 1
			}
		)
	};
}

function puzzle(): Entities {
	return {
		h1: polygon(oval(170, 240, 55, 75), { tone: 'muted', fill: 0.12, width: 2 }),
		f1: polygon([180, 150, 230, 115, 238, 127, 192, 166], { tone: 'given', fill: 0.3, width: 2 }),
		t1: text(190, 360, 'a friend tickles', { size: 17 }),
		t1b: text(190, 386, 'your palm', { size: 17 }),
		...meter(320, 0.9, 'm1'),
		h2: polygon(oval(520, 240, 55, 75), { tone: 'muted', fill: 0.12, width: 2 }),
		f2: polygon([530, 150, 580, 115, 588, 127, 542, 166], { tone: 'muted', fill: 0.3, width: 2 }),
		t2: text(540, 360, 'you tickle', { size: 17 }),
		t2b: text(540, 386, 'your own palm', { size: 17 }),
		...meter(670, 0.15, 'm2'),
		q: text(670, 110, '?', { size: 44, tone: 'unknown' }),
		mt: text(330, 132, 'how ticklish', { size: 15, tone: 'muted', bold: false })
	};
}

// ── Step 4: two halves, crossed wiring (top view) ─────────────────────────
function halves(): Entities {
	return {
		lh: polygon(oval(345, 200, 62, 120), { tone: 'blue', fill: 0.2, width: 2 }),
		rh: polygon(oval(455, 200, 62, 120), { tone: 'error', fill: 0.2, width: 2 }),
		cc: polygon([388, 165, 412, 165, 412, 235, 388, 235], { tone: TISSUE, fill: 0.7, width: 1.5 }),
		front: text(400, 60, 'front', { size: 15, tone: 'muted', bold: false }),
		lhT: text(345, 340, 'left half', { size: 16, tone: 'blue' }),
		rhT: text(455, 340, 'right half', { size: 16, tone: 'error' }),
		ccL: segment(412, 200, 560, 120, { tone: 'muted', width: 1.2, dashed: true }),
		ccT: text(568, 112, 'bridge of fibres', { size: 16, anchor: 'start' }),
		ccT2: text(568, 136, '(corpus callosum)', { size: 15, anchor: 'start', bold: false }),
		x1: segment(330, 260, 640, 380, { tone: 'blue', width: 3, arrow: 'end' }),
		x2: segment(470, 260, 160, 380, { tone: 'error', width: 3, arrow: 'end' }),
		bL: text(110, 405, 'body’s left side', { size: 16, tone: 'error' }),
		bR: text(690, 405, 'body’s right side', { size: 16, tone: 'blue' })
	};
}

// ── Step 7: prediction loop ───────────────────────────────────────────────
function box(
	id: string,
	x: number,
	y: number,
	w: number,
	label: string,
	tone: Tone = 'ink'
): Entities {
	return {
		[id]: polygon([x - w / 2, y - 24, x + w / 2, y - 24, x + w / 2, y + 24, x - w / 2, y + 24], {
			tone,
			fill: 0.12,
			width: 2
		}),
		[`${id}T`]: text(x, y, label, { size: 16, tone })
	};
}

function prediction(): Entities {
	return {
		...box('cmd', 160, 90, 250, 'move my fingers'),
		...box('pred', 160, 250, 250, 'expected touch', 'accent'),
		...box('real', 620, 90, 250, 'touch on the palm'),
		...box('cmp', 620, 250, 250, 'compare'),
		...box('out', 620, 380, 300, 'they match: feeling damped', 'result'),
		a1: segment(160, 116, 160, 222, { arrow: 'end', width: 2.5, tone: 'accent' }),
		a1T: text(175, 170, 'cerebellum predicts', { size: 15, tone: 'accent', anchor: 'start' }),
		a2: segment(287, 90, 493, 90, { arrow: 'end', width: 2.5 }),
		a2T: text(390, 70, 'your hand does it', { size: 15 }),
		a3: segment(620, 116, 620, 224, { arrow: 'end', width: 2.5 }),
		a4: segment(287, 250, 493, 250, { arrow: 'end', width: 2.5, tone: 'accent' }),
		a5: segment(620, 276, 620, 354, { arrow: 'end', width: 2.5, tone: 'result' })
	};
}

// ── Step 8: the robot experiment ──────────────────────────────────────────
const LEVEL: Record<number, number> = { 0: 0.2, 100: 0.4, 200: 0.6, 300: 0.75 };

function robot(delay: number) {
	const lv = LEVEL[delay] ?? 0.2;
	return {
		scene: {
			entities: {
				hand: polygon(oval(120, 200, 50, 30), { tone: 'muted', fill: 0.15, width: 2 }),
				handT: text(120, 260, 'you move a lever', { size: 16 }),
				robot: polygon([270, 160, 390, 160, 390, 240, 270, 240], {
					tone: 'blue',
					fill: 0.15,
					width: 2
				}),
				robotT: text(330, 200, 'robot', { size: 17, tone: 'blue' }),
				a1: segment(175, 200, 262, 200, { arrow: 'end', width: 2.5 }),
				a2: segment(398, 200, 485, 200, { arrow: 'end', width: 2.5, tone: 'blue' }),
				delayT: text(330, 135, `adds a delay: ${delay} ms`, { size: 16, tone: 'accent' }),
				palm: polygon(oval(540, 200, 48, 34), { tone: 'muted', fill: 0.15, width: 2 }),
				palmT: text(540, 260, 'foam strokes your palm', { size: 16 }),
				...meter(720, lv, 'm'),
				mT: text(720, 360, 'how ticklish', { size: 15, tone: 'muted', bold: false }),
				note: text(330, 380, 'the trend found, not exact values', {
					size: 15,
					tone: 'muted',
					bold: false
				})
			}
		},
		metrics: { tickle: delay === 0 ? 'weak' : delay >= 200 ? 'much stronger' : 'stronger' }
	};
}

// ── Step 9: the 10 % myth ─────────────────────────────────────────────────
function energy(): Entities {
	return {
		c: chart(120, 90, 560, 260, ['share of body mass', 'share of resting energy'], [[2, 20]], {
			max: 25,
			values: true,
			ticks: 5,
			yLabel: '%',
			catTones: ['given', 'accent']
		})
	};
}

const lesson: LessonInput = {
	id: 'the-brain',
	title: 'The brain: why can’t you tickle yourself?',
	summary:
		'A friend can tickle you; you can’t. Tour the cerebrum, cerebellum and brainstem to find the part that predicts your own touch, and bust the “10 % of your brain” myth on the way.',
	level: 'beginner',
	minutes: 9,
	version: 1,
	requires: ['nerves-and-signals'],
	metrics: [
		{ key: 'part', label: 'Part in focus' },
		{ key: 'tickle', label: 'Self-tickle' }
	],
	goals: [
		{ text: 'Name the cerebrum, cerebellum and brainstem and what each does', step: 6 },
		{ text: 'Explain why the left side of the brain controls the right side of the body', step: 4 },
		{ text: 'Explain self-tickling with the cerebellum’s prediction', step: 7 },
		{ text: 'Correct the “10 % of the brain” myth', step: 9 }
	],
	steps: [
		{
			short: 'Tickle',
			chapter: 'problem',
			title: 'Why can’t you tickle yourself?',
			body: [
				'If a friend lightly strokes your palm or the sole of your foot, you squirm. Do exactly the same stroke with your own fingers, and you feel hardly anything.',
				'Your skin is the same and the touch is the same. So the difference must be made inside your head. <b>Which part of the brain is doing it, and why?</b>'
			],
			changes: ['+ two hands being tickled', '+ a ticklish-meter for each', '+ a “?”'],
			metrics: { part: '?', tickle: 'weak' },
			scene: { entities: puzzle() }
		},
		{
			short: 'Three parts',
			chapter: 'explore',
			title: 'Three main parts',
			body: [
				'An adult brain weighs about 1.3–1.4 kg and feels like firm jelly. Seen from the side it has three main parts. The big, wrinkled dome on top is the <b>cerebrum</b>. Tucked under its back is the smaller, finely ridged <b>cerebellum</b> (“little brain”). The <b>brainstem</b> joins them to the spinal cord.',
				'The wrinkles pack a large sheet of nerve tissue into a small skull.'
			],
			callout: {
				kind: 'tip',
				text: 'The brain is cushioned by the skull, three protective membranes (the meninges) and a clear fluid. Meningitis is an infection of those membranes.'
			},
			changes: ['− hands', '+ a brain from the side, front on the left', '+ its three parts named'],
			metrics: { part: 'whole brain', tickle: 'weak' },
			scene: { entities: brainSide({ labels: true }) }
		},
		{
			short: 'Cerebrum',
			chapter: 'explore',
			title: 'The cerebrum: thinking, senses, movement',
			body: [
				'The cerebrum is about four-fifths of the brain. It is where you think, remember, plan, speak and decide, where you become aware of what your senses report, and where you choose to move.',
				'Different areas, called <b>lobes</b>, have different main jobs: the <b>frontal</b> lobe plans and starts movements; the <b>parietal</b> lobe handles touch; the <b>occipital</b> lobe at the back handles vision; the <b>temporal</b> lobe handles hearing and helps with memory.'
			],
			callout: {
				kind: 'insight',
				text: 'Vision is handled at the back of the head, far from the eyes. A hard knock to the back of the head can make you “see stars”.'
			},
			changes: ['~ cerebrum highlighted', '+ the four lobes'],
			metrics: { part: 'cerebrum', tickle: 'weak' },
			scene: { entities: brainSide({ hi: ['cerebrum'], lobes: true }) }
		},
		{
			short: 'Crossed wiring',
			chapter: 'explore',
			title: 'Two halves, wired crosswise',
			body: [
				'From above, the cerebrum is split into a left and a right half, joined by a thick bridge of nerve fibres, the <b>corpus callosum</b>.',
				'Most nerve pathways cross over on the way. So the <b>left half controls and feels the right side of the body</b>, and the right half the left side. That is why a stroke on one side of the brain affects the opposite side of the body.'
			],
			callout: {
				kind: 'warn',
				text: '“Left-brained” (logical) and “right-brained” (creative) people are a myth. Some skills lean to one side, such as language mostly on the left, but everyone uses both halves together all the time.'
			},
			changes: [
				'− side view',
				'+ the brain from above, two halves',
				'+ crossing pathways to the body'
			],
			metrics: { part: 'cerebrum: two halves', tickle: 'weak' },
			scene: { entities: halves() }
		},
		{
			short: 'Cerebellum',
			chapter: 'explore',
			title: 'The cerebellum: balance and smooth movement',
			body: [
				'The cerebellum does not decide what to do. It makes your movements smooth, accurate and well timed, and keeps your balance and posture. It is what lets you walk a straight line, touch your nose with your eyes shut, or catch a ball.',
				'It also learns: practising a skill such as cycling or typing trains it. And it <b>predicts</b> what each of your own movements should feel like.'
			],
			callout: {
				kind: 'insight',
				text: 'Alcohol affects the cerebellum early, which is one reason a drunk person sways and slurs. Police roadside tests check exactly these skills.'
			},
			changes: ['− top view', '+ side view again', '~ cerebellum highlighted'],
			metrics: { part: 'cerebellum', tickle: 'weak' },
			scene: { entities: brainSide({ hi: ['cerebellum'], labels: true }) }
		},
		{
			short: 'Brainstem',
			chapter: 'explore',
			title: 'The brainstem: the autopilot',
			body: [
				'The brainstem runs the jobs you never think about: <b>breathing</b>, <b>heartbeat</b> and blood pressure. It also controls swallowing, coughing, sneezing and vomiting, and every message between brain and body passes through it.',
				'It works while you sleep, and even in deep anaesthesia. Damage here is far more dangerous than damage to most of the cerebrum.'
			],
			changes: ['~ brainstem highlighted'],
			metrics: { part: 'brainstem', tickle: 'weak' },
			scene: { entities: brainSide({ hi: ['stem'], labels: true }) }
		},
		{
			short: 'The answer',
			chapter: 'insight',
			title: 'Your cerebellum saw it coming',
			body: [
				'When you decide to move your fingers, a copy of the order goes to the cerebellum. It predicts the touch those fingers will make. When the real touch arrives, it matches the prediction, and the feeling is turned down.',
				'A friend’s fingers are not under your control, so there is no prediction to match. The touch arrives as a surprise, at full strength, and surprise is much of what makes tickling ticklish.'
			],
			callout: {
				kind: 'insight',
				text: 'The same trick lets you tell your own movements from the world’s. It is one reason your own footsteps don’t startle you the way someone else’s can.'
			},
			changes: ['− brain', '+ the prediction loop: command, expected touch, real touch, compare'],
			metrics: { part: 'cerebellum', tickle: 'weak' },
			scene: { entities: prediction() }
		},
		{
			short: 'Robot test',
			chapter: 'prove',
			title: 'How we know: the tickling robot',
			body: [
				'Around the year 2000, researchers in London tested this. People moved a lever, and a robot copied the movement to stroke their palm with soft foam. With no delay, it felt like self-tickling: weak.',
				'Then the robot added a short delay. The longer the delay, even a fraction of a second, the <b>more ticklish</b> it felt, because the touch no longer matched the prediction. Brain scans showed the cerebellum responding differently to self-made touch. Try the delays.'
			],
			changes: ['− prediction loop', '+ a hand, a robot and a palm', '+ slider: delay'],
			interact: {
				kind: 'slider',
				controls: [
					{ key: 'd', label: 'Delay (ms)', min: 0, max: 300, value: 0, snaps: [0, 100, 200, 300] }
				]
			},
			metrics: { part: 'cerebellum', ...robot(0).metrics },
			scene: robot(0).scene,
			live: (v) => {
				const d = [0, 100, 200, 300].includes(Number(v.d)) ? Number(v.d) : 0;
				const r = robot(d);
				return { scene: r.scene, metrics: { part: 'cerebellum', ...r.metrics } };
			}
		},
		{
			short: 'The 10% myth',
			chapter: 'insight',
			title: 'You use all of your brain',
			body: [
				'A popular claim says we use only 10 % of our brain. It is false. Brain scans show activity in every region over a day, and damage to almost any area causes some problem.',
				'The brain is also far too costly to carry spare. It is about <b>2 % of your body mass</b> but uses about <b>20 % of your energy</b> at rest, mostly to keep its 86 billion or so neurons ready to signal.'
			],
			callout: {
				kind: 'warn',
				text: 'Not every neuron fires at the same moment; that would be a seizure. “Using all of it” means every part has work to do.'
			},
			changes: ['− robot', '+ chart: 2 % of the mass, 20 % of the energy'],
			metrics: { part: 'whole brain', tickle: 'damped' },
			scene: { entities: energy() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>The <b>cerebrum</b> thinks, remembers, senses and starts voluntary movements; its lobes have different main jobs (frontal, parietal, occipital, temporal).</li><li>Its two halves are joined by the <b>corpus callosum</b>; the left half controls the right side of the body.</li><li>The <b>cerebellum</b> keeps balance and makes movements smooth; it predicts the feel of your own touch, so you can’t tickle yourself.</li><li>The <b>brainstem</b> runs breathing, heartbeat and swallowing, and joins brain to spinal cord.</li><li>You use all of your brain: about 2 % of body mass, about 20 % of resting energy.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: the eye, and why a dark room slowly fills with shapes.'
			},
			changes: ['− chart', '+ the brain from the side, all parts named'],
			metrics: { part: 'whole brain', tickle: 'damped' },
			scene: { entities: brainSide({ lobes: true, labels: true }) }
		}
	],
	quiz: [
		{
			kind: 'choice',
			question:
				'After a stroke, a man cannot move his left arm well. Where is the damage most likely?',
			choices: [
				{ text: 'The left half of the cerebrum' },
				{ text: 'The right half of the cerebrum', correct: true },
				{ text: 'The brainstem only' }
			],
			explain:
				'Most pathways cross, so the right half of the cerebrum controls the left side of the body.'
		},
		{
			kind: 'choice',
			question: 'Which part of the brain keeps you breathing while you sleep?',
			choices: [
				{ text: 'The frontal lobe' },
				{ text: 'The cerebellum' },
				{ text: 'The corpus callosum' },
				{ text: 'The brainstem', correct: true }
			],
			explain: 'The brainstem controls breathing, heartbeat and blood pressure automatically.'
		},
		{
			kind: 'choice',
			question: 'Why does a robot-delayed stroke of your own movement feel more ticklish?',
			choices: [
				{ text: 'Robots press harder than fingers' },
				{ text: 'The touch no longer matches the cerebellum’s prediction', correct: true },
				{ text: 'The delay makes the skin more sensitive' },
				{ text: 'You use more of your brain when a machine is involved' }
			],
			explain: 'A mismatch between predicted and real touch means the feeling is not damped.'
		},
		{
			kind: 'number',
			question:
				'A person’s brain is 1.4 kg and their body is 70 kg. What percentage of their body mass is brain?',
			answer: 2,
			unit: '%',
			explain:
				'$1.4 \\div 70 = 0.02$, which is 2 %, yet the brain uses about 20 % of resting energy.'
		}
	]
};

export default lesson;
