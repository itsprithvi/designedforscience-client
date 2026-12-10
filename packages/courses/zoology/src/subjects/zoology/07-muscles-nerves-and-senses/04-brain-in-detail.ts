import type { Entity, Tone } from '@dfs/engine';
import { circle, plot, polygon, segment, table, text, type Frame } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Course map: curriculum/zoology/README.md, module 07, `brain-in-detail`.
 * Facts: NCERT Class 11 ch. 21 (forebrain: cerebrum, corpus callosum,
 * cortex as grey matter, inner white matter, thalamus, hypothalamus, limbic
 * system; midbrain with corpora quadrigemina and the cerebral aqueduct;
 * hindbrain: pons, cerebellum, medulla; midbrain + hindbrain = brain stem).
 * Phineas Gage: 13 September 1848, Cavendish, Vermont; tamping iron about
 * 1.1 m long and about 6 kg, entering below the left cheekbone and leaving
 * through the top of the head; accounts by his doctor, John Harlow (1868),
 * describe a change in personality; historians now think he later regained
 * much social function. Paul Broca, 1861: loss of speech production with
 * damage to the left frontal lobe. Nielsen et al. 2013 (PLOS ONE, more than
 * 1,000 people): no evidence for "left-brained" or "right-brained" people.
 *
 * The brain (side view and midline cut), the rod, the EEG traces and the
 * network picture are all built from generic shapes here; the bio kit has
 * no brain entity. Front of the head is on the left in every picture.
 */

type Entities = Record<string, Entity>;

function oval(cx: number, cy: number, rx: number, ry: number, n = 40, ryBottom = ry): number[] {
	const out: number[] = [];
	for (let i = 0; i < n; i++) {
		const a = (i / n) * Math.PI * 2;
		const s = Math.sin(a);
		out.push(cx + rx * Math.cos(a), cy + (s > 0 ? ryBottom : ry) * s);
	}
	return out;
}

// cerebrum: centre (400, 190), 460 wide; flatter underneath
const CEREBRUM = oval(400, 190, 230, 130, 48, 85);
const FORE: Tone = 'given';
const MID: Tone = 'result';
const HIND: Tone = 'blue';

interface BrainOpts {
	/** Fill opacity of the cerebrum. */
	fill?: number;
	tones?: boolean;
	faded?: boolean;
}

/** Cerebellum and brain stem, shared by both views. */
function lower(o: BrainOpts): Entities {
	const t = o.tones;
	return {
		cbl: polygon(oval(560, 300, 80, 48), {
			tone: t ? HIND : 'muted',
			fill: o.faded ? 0.08 : 0.3,
			width: 2
		}),
		mid: polygon([418, 250, 458, 250, 462, 292, 424, 292], {
			tone: t ? MID : 'muted',
			fill: o.faded ? 0.08 : 0.35,
			width: 2
		}),
		pons: polygon(oval(447, 318, 34, 26), {
			tone: t ? HIND : 'muted',
			fill: o.faded ? 0.08 : 0.35,
			width: 2
		}),
		med: polygon([424, 342, 470, 342, 462, 405, 436, 405], {
			tone: t ? HIND : 'muted',
			fill: o.faded ? 0.08 : 0.35,
			width: 2
		}),
		cord: polygon([438, 405, 460, 405, 458, 428, 440, 428], {
			tone: 'muted',
			fill: 0.15,
			width: 1.5
		})
	};
}

/** The midline cut: corpus callosum, thalamus, hypothalamus, pituitary. */
function inner(o: BrainOpts & { limbic?: boolean }): Entities {
	const t = o.tones;
	const cc: number[] = [];
	for (let i = 0; i <= 20; i++) {
		const a = Math.PI - (i / 20) * Math.PI;
		cc.push(410 + 120 * Math.cos(a), 205 - 55 * Math.sin(a));
	}
	for (let i = 20; i >= 0; i--) {
		const a = Math.PI - (i / 20) * Math.PI;
		cc.push(410 + 104 * Math.cos(a), 205 - 40 * Math.sin(a));
	}
	const out: Entities = {
		cc: polygon(cc, { tone: t ? FORE : 'ink', fill: 0.45, width: 1.5 }),
		thal: polygon(oval(425, 225, 36, 20), { tone: t ? FORE : 'accent', fill: 0.4, width: 2 }),
		hyp: polygon(oval(378, 255, 22, 13), { tone: t ? FORE : 'error', fill: 0.4, width: 2 }),
		stalk: segment(372, 267, 368, 282, { width: 2.5, tone: 'muted' }),
		pit: circle(367, 290, 9, { tone: 'muted', filled: true })
	};
	if (o.limbic)
		out.lim = polygon(oval(420, 222, 80, 46), {
			tone: 'unknown',
			fill: 0,
			width: 2.5,
			dashed: true
		});
	return out;
}

function sagittal(o: BrainOpts & { limbic?: boolean } = {}): Entities {
	return {
		cer: polygon(CEREBRUM, { tone: o.tones ? FORE : 'muted', fill: o.fill ?? 0.15, width: 2.5 }),
		...lower(o),
		...inner(o)
	};
}

/** Side view with the four lobes divided by their main grooves. */
function lateral(o: BrainOpts = {}): Entities {
	return {
		cer: polygon(CEREBRUM, { tone: 'muted', fill: o.fill ?? 0.15, width: 2.5 }),
		...lower(o),
		cs: polygon([430, 61, 415, 120, 395, 190], { open: true, tone: 'ink', width: 2, fill: 0 }),
		ls: polygon([215, 240, 300, 215, 380, 205, 470, 190], {
			open: true,
			tone: 'ink',
			width: 2,
			fill: 0
		}),
		po: polygon([565, 100, 575, 170, 590, 245], { open: true, tone: 'ink', width: 2, fill: 0 })
	};
}

const lobeLabels = (): Entities => ({
	fr: text(285, 150, 'frontal', { size: 17, tone: 'error' }),
	pa: text(495, 130, 'parietal', { size: 17, tone: 'given' }),
	oc: text(600, 195, 'occipital', { size: 15, tone: 'blue' }),
	te: text(355, 245, 'temporal', { size: 17, tone: 'result' })
});

// ── Step 1: Gage ────────────────────────────────────────────────────────────
function gage(): Entities {
	return {
		...lateral({ faded: true }),
		rod: segment(225, 420, 335, 25, { width: 9, tone: 'accent' }),
		rodT: text(110, 70, 'iron rod', { size: 17, tone: 'accent' }),
		rodT2: text(110, 95, 'about 1.1 m, 6 kg', { size: 15, bold: false }),
		when: text(690, 60, '1848', { size: 22 }),
		when2: text(690, 88, 'Vermont, USA', { size: 15, bold: false }),
		q: text(690, 360, '?', { size: 44, tone: 'unknown' }),
		q2: text(690, 405, 'what changed?', { size: 16 })
	};
}

// ── Step 2: three regions ──────────────────────────────────────────────────
function regions(): Entities {
	return {
		...sagittal({ tones: true, fill: 0.2 }),
		f: text(130, 110, 'forebrain', { size: 18, tone: FORE }),
		f2: text(130, 135, 'cerebrum, thalamus,', { size: 15, bold: false }),
		f3: text(130, 158, 'hypothalamus', { size: 15, bold: false }),
		mT: text(300, 395, 'midbrain', { size: 18, tone: MID }),
		mL: segment(345, 390, 418, 280, { width: 1.5, tone: MID }),
		h: text(690, 340, 'hindbrain', { size: 18, tone: HIND }),
		h2: text(690, 365, 'pons, cerebellum,', { size: 15, bold: false }),
		h3: text(690, 388, 'medulla', { size: 15, bold: false }),
		front: text(60, 400, '← front', { size: 15, tone: 'muted', anchor: 'start' })
	};
}

// ── Step 3: lobes ───────────────────────────────────────────────────────────
function lobes(): Entities {
	return {
		...lateral(),
		...lobeLabels(),
		mo: text(130, 60, 'movement strip', { size: 15, tone: 'error', anchor: 'start', bold: false }),
		moL: segment(250, 62, 418, 90, { width: 1.5, tone: 'error' }),
		se: text(600, 50, 'touch strip', { size: 15, tone: 'given', anchor: 'start', bold: false }),
		seL: segment(598, 52, 450, 92, { width: 1.5, tone: 'given' }),
		vis: text(690, 270, 'vision', { size: 15, tone: 'blue', bold: false }),
		visL: segment(668, 262, 615, 220, { width: 1.5, tone: 'blue' }),
		hear: text(230, 300, 'hearing', { size: 15, tone: 'result', bold: false }),
		hearL: segment(262, 290, 330, 255, { width: 1.5, tone: 'result' }),
		cblT: text(690, 330, 'cerebellum', { size: 15, tone: 'muted' }),
		cblL: segment(650, 330, 625, 318, { width: 1.5, tone: 'muted' })
	};
}

// ── Step 4: inside the forebrain ───────────────────────────────────────────
function forebrain(): Entities {
	return {
		...sagittal({ limbic: true, fill: 0.12 }),
		ccT: text(410, 120, 'corpus callosum', { size: 15 }),
		ccL: segment(410, 128, 410, 148, { width: 1.5, tone: 'ink' }),
		thT: text(640, 160, 'thalamus', { size: 15, tone: 'accent', anchor: 'start' }),
		thL: segment(636, 163, 458, 222, { width: 1.5, tone: 'accent' }),
		hyT: text(150, 300, 'hypothalamus', { size: 15, tone: 'error' }),
		hyL: segment(205, 296, 357, 258, { width: 1.5, tone: 'error' }),
		piT: text(200, 345, 'pituitary gland', { size: 15, tone: 'muted' }),
		piL: segment(262, 340, 357, 292, { width: 1.5, tone: 'muted' }),
		liT: text(640, 210, 'limbic system', { size: 15, tone: 'unknown', anchor: 'start' }),
		liT2: text(640, 232, '(simplified ring)', {
			size: 14,
			tone: 'unknown',
			anchor: 'start',
			bold: false
		}),
		liL: segment(636, 215, 500, 222, { width: 1.5, tone: 'unknown' })
	};
}

// ── Step 5: midbrain and hindbrain ─────────────────────────────────────────
function hindbrain(): Entities {
	return {
		...sagittal({ fill: 0.06, faded: false }),
		mT: text(250, 375, 'midbrain', { size: 15, tone: MID }),
		mL: segment(290, 370, 420, 275, { width: 1.5, tone: MID }),
		pT: text(250, 410, 'pons', { size: 15, tone: HIND }),
		pL: segment(272, 405, 414, 322, { width: 1.5, tone: HIND }),
		meT: text(560, 410, 'medulla', { size: 15, tone: HIND }),
		meL: segment(525, 405, 467, 380, { width: 1.5, tone: HIND }),
		cT: text(700, 300, 'cerebellum', { size: 15, tone: HIND }),
		cL: segment(655, 300, 640, 300, { width: 1.5, tone: HIND }),
		stem: text(700, 380, 'brain stem =', { size: 15 }),
		stem2: text(700, 402, 'mid + pons + medulla', { size: 14, bold: false })
	};
}

// ── Step 6: lessons from injuries ──────────────────────────────────────────
function injuries(): Entities {
	return {
		t: table(
			40,
			80,
			[
				['Who', 'Damage', 'What was lost'],
				['Phineas Gage, 1848', 'front of the frontal lobes', 'self-control, planning'],
				['Broca’s patient, 1861', 'left frontal lobe', 'speaking (understood fine)'],
				['many stroke patients', 'one side of the brain', 'movement of the other side']
			],
			{ colW: [210, 250, 260], rowH: 50, size: 16 }
		),
		note: text(400, 330, 'Damage in one place, one ability lost: evidence that areas specialise.', {
			size: 16,
			bold: false
		}),
		note2: text(400, 360, 'But injuries are rare, messy and studied only after the event.', {
			size: 16,
			bold: false
		})
	};
}

// ── Step 7: EEG and fMRI ───────────────────────────────────────────────────
const E1: Frame = { x: 50, y: 110, w: 300, h: 70, xmin: 0, xmax: 1, ymin: -1, ymax: 1 };
const E2: Frame = { x: 50, y: 250, w: 300, h: 70, xmin: 0, xmax: 1, ymin: -1, ymax: 1 };
function wave(cycles: number, amp: number): number[] {
	const pts: number[] = [];
	for (let i = 0; i <= 160; i++) {
		const x = i / 160;
		pts.push(x, amp * Math.sin(2 * Math.PI * cycles * x) * (0.8 + 0.2 * Math.sin(17 * x)));
	}
	return pts;
}
function scans(): Entities {
	return {
		eT: text(200, 70, 'EEG: electrodes on the scalp', { size: 16 }),
		w1: plot(E1, wave(20, 0.35), { tone: 'accent', width: 2 }),
		w1T: text(200, 205, 'awake: small, fast waves', { size: 15, bold: false }),
		w2: plot(E2, wave(3, 0.95), { tone: 'blue', width: 2 }),
		w2T: text(200, 345, 'deep sleep: large, slow waves', { size: 15, bold: false }),
		div: segment(400, 70, 400, 400, { width: 1.5, tone: 'muted', dashed: true }),
		fT: text(600, 70, 'fMRI: where blood oxygen rises', { size: 16 }),
		b: polygon(oval(600, 210, 150, 90, 40, 60), { tone: 'muted', fill: 0.12, width: 2 }),
		hot: circle(715, 210, 24, { tone: 'error', filled: true }),
		hot2: circle(715, 210, 12, { tone: 'error', filled: true }),
		fT2: text(600, 330, 'looking at pictures: the back', { size: 15, bold: false }),
		fT3: text(600, 354, '(occipital lobe) lights up', { size: 15, bold: false }),
		front: text(450, 300, '← front', { size: 14, tone: 'muted', anchor: 'start' })
	};
}

// ── Step 8: back to Gage ───────────────────────────────────────────────────
function gageExplained(): Entities {
	return {
		...lateral({ faded: true }),
		pf: polygon(oval(250, 170, 70, 70), { tone: 'error', fill: 0.3, width: 2 }),
		pfT: text(770, 45, 'front of the frontal lobe', { size: 16, tone: 'error', anchor: 'end' }),
		pfT2: text(770, 69, '(prefrontal cortex)', {
			size: 15,
			tone: 'error',
			anchor: 'end',
			bold: false
		}),
		rod: segment(225, 420, 335, 25, { width: 9, tone: 'accent' }),
		j1: text(620, 330, 'planning ahead', { size: 16 }),
		j2: text(620, 356, 'self-control', { size: 16 }),
		j3: text(620, 382, 'social judgement', { size: 16 })
	};
}

// ── Step 9: networks, not halves ───────────────────────────────────────────
const NODES: [number, number][] = [
	[260, 150],
	[330, 100],
	[450, 95],
	[540, 130],
	[600, 190],
	[480, 200],
	[350, 230],
	[560, 300]
];
const LINKS: [number, number][] = [
	[0, 1],
	[1, 2],
	[2, 3],
	[3, 4],
	[4, 5],
	[5, 6],
	[6, 0],
	[0, 5],
	[2, 6],
	[1, 4],
	[4, 7],
	[5, 7]
];
function network(): Entities {
	const out: Entities = { ...lateral({ fill: 0.06, faded: true }) };
	LINKS.forEach(([a, b], i) => {
		const [x1, y1] = NODES[a]!;
		const [x2, y2] = NODES[b]!;
		out[`l${i}`] = segment(x1, y1, x2, y2, { width: 2, tone: 'accent' });
	});
	NODES.forEach(([x, y], i) => (out[`n${i}`] = circle(x, y, 9, { tone: 'accent', filled: true })));
	out.t = text(400, 425 - 10, 'Every task uses areas spread across both halves, working together', {
		size: 16,
		bold: false
	});
	return out;
}

// ── Step 10: recap ─────────────────────────────────────────────────────────
function recap(): Entities {
	return {
		...sagittal({ tones: true, fill: 0.18, limbic: true }),
		ccT: text(410, 120, 'corpus callosum', { size: 15 }),
		ccL: segment(410, 128, 410, 148, { width: 1.5, tone: 'ink' }),
		thT: text(640, 160, 'thalamus', { size: 15, anchor: 'start' }),
		thL: segment(636, 163, 458, 222, { width: 1.5, tone: 'ink' }),
		hyT: text(150, 300, 'hypothalamus', { size: 15 }),
		hyL: segment(205, 296, 357, 258, { width: 1.5, tone: 'ink' }),
		mT: text(250, 375, 'midbrain', { size: 15, tone: MID }),
		mL: segment(290, 370, 420, 275, { width: 1.5, tone: MID }),
		pT: text(250, 410, 'pons', { size: 15, tone: HIND }),
		pL: segment(272, 405, 414, 322, { width: 1.5, tone: HIND }),
		meT: text(560, 410, 'medulla', { size: 15, tone: HIND }),
		meL: segment(525, 405, 467, 380, { width: 1.5, tone: HIND }),
		cT: text(700, 300, 'cerebellum', { size: 15, tone: HIND }),
		cL: segment(655, 300, 640, 300, { width: 1.5, tone: HIND })
	};
}

const lesson: LessonInput = {
	id: 'brain-in-detail',
	title: 'Mapping the brain: how we know what does what',
	summary:
		'In 1848 an iron rod went through a railway worker’s head. He lived, but people said he was no longer the same man. Follow the injuries, recordings and scans that mapped the brain.',
	level: 'intermediate',
	minutes: 10,
	version: 1,
	requires: ['synapses', 'the-brain'],
	metrics: [
		{ key: 'region', label: 'Region' },
		{ key: 'evidence', label: 'Evidence' }
	],
	goals: [
		{ text: 'Name the parts of the forebrain, midbrain and hindbrain', step: 2 },
		{
			text: 'Give the main job of the cerebral lobes, thalamus, hypothalamus and limbic system',
			step: 4
		},
		{ text: 'Give the jobs of the pons, cerebellum and medulla', step: 5 },
		{ text: 'Explain how injuries, EEG and fMRI show what brain areas do', step: 7 }
	],
	steps: [
		{
			short: 'The iron rod',
			chapter: 'problem',
			title: 'A rod through the head, and a changed man',
			body: [
				'In 1848, in Vermont, USA, a railway foreman named <b>Phineas Gage</b> was packing explosive into rock with an iron rod about 1.1 m long. A spark set it off. The rod shot up through his left cheek and out of the top of his head.',
				'He survived, walked and talked. But his doctor wrote that the polite, reliable foreman became impatient, rude and unable to stick to plans. <b>How could damage to one part of the brain change who someone is?</b>'
			],
			changes: [
				'+ side view of a brain, front to the left',
				'+ the rod’s path through the front of the brain'
			],
			metrics: { region: '?', evidence: '?' },
			scene: { entities: gage() }
		},
		{
			short: 'Three regions',
			chapter: 'explore',
			title: 'Forebrain, midbrain, hindbrain',
			body: [
				'Cut a brain down the middle, front to back, and you see three regions. The <b>forebrain</b> is the huge cerebrum plus two deeper parts, the thalamus and hypothalamus. The small <b>midbrain</b> sits below them.',
				'The <b>hindbrain</b> is the pons, the cerebellum at the back, and the medulla, which joins the spinal cord. NCERT calls the midbrain and hindbrain together the <b>brain stem</b>; most other books count only the midbrain, pons and medulla, leaving out the cerebellum.'
			],
			changes: [
				'− rod',
				'~ the brain is cut down the middle',
				'+ forebrain, midbrain and hindbrain in three colours'
			],
			metrics: { region: 'fore · mid · hind', evidence: '?' },
			scene: { entities: regions() }
		},
		{
			short: 'The cerebrum',
			chapter: 'explore',
			title: 'A folded sheet with four lobes',
			body: [
				'The cerebrum is two halves, the <b>cerebral hemispheres</b>. Their surface, the <b>cerebral cortex</b>, is <b>grey matter</b>: a sheet of neuron cell bodies, folded so that more fits inside the skull. Beneath it lies <b>white matter</b>, bundles of myelinated fibres.',
				'Each hemisphere has four lobes. A strip at the back of the <b>frontal</b> lobe sends commands to muscles; a strip at the front of the <b>parietal</b> lobe receives touch. The <b>occipital</b> lobe handles vision, the <b>temporal</b> lobe hearing.'
			],
			callout: {
				kind: 'concept',
				text: 'Much of the cortex is neither clearly sensory nor motor. These <b>association areas</b> link information for memory, language and reasoning.'
			},
			changes: [
				'~ back to a side view',
				'+ the main grooves dividing four lobes',
				'+ movement, touch, vision and hearing areas'
			],
			metrics: { region: 'forebrain: cerebrum', evidence: '?' },
			scene: { entities: lobes() }
		},
		{
			short: 'Deep forebrain',
			chapter: 'explore',
			title: 'The bridge, the relay and the thermostat',
			body: [
				'A thick band of fibres, the <b>corpus callosum</b>, joins the two hemispheres. Below it, the <b>thalamus</b> is a relay station: nearly all sensory signals pass through it on their way to the cortex.',
				'Under the thalamus, the small <b>hypothalamus</b> controls body temperature, hunger and thirst, and makes hormones that steer the pituitary gland. Around them, the <b>limbic system</b> (including the amygdala and hippocampus) handles emotions such as fear and pleasure, and helps form memories.'
			],
			changes: [
				'~ cut down the middle again',
				'+ corpus callosum, thalamus, hypothalamus, pituitary',
				'+ a dashed ring for the limbic system'
			],
			metrics: { region: 'forebrain: deep parts', evidence: '?' },
			scene: { entities: forebrain() }
		},
		{
			short: 'Mid and hind',
			chapter: 'explore',
			title: 'The brain stem and the cerebellum',
			body: [
				'The <b>midbrain</b> carries four small swellings, the <b>corpora quadrigemina</b>, which help with reflexes of seeing and hearing, such as turning your eyes towards a sudden flash.',
				'The <b>pons</b> is mostly fibre tracts linking brain regions. The <b>cerebellum</b>, very deeply folded, coordinates movement and balance. The <b>medulla</b> holds centres that control breathing, heart rate and blood pressure reflexes, and stomach secretions.'
			],
			callout: {
				kind: 'insight',
				text: 'This is why brain stem damage is so dangerous: the medulla runs breathing and heartbeat without any thought from you.'
			},
			changes: ['− forebrain labels', '+ midbrain, pons, medulla and cerebellum labelled'],
			metrics: { region: 'midbrain, hindbrain', evidence: '?' },
			scene: { entities: hindbrain() }
		},
		{
			short: 'Injuries',
			chapter: 'prove',
			title: 'How we know, 1: what injuries take away',
			body: [
				'For most of history, the only evidence was damage. In 1861 the French doctor Paul Broca studied a patient who understood speech but could say almost nothing. After the patient died, Broca found damage in the <b>left frontal lobe</b>, now called <b>Broca’s area</b>.',
				'Stroke patients told the same story: damage to the movement strip on one side paralyses the <b>opposite</b> side of the body.'
			],
			changes: ['− brain', '+ table: who, what was damaged, what was lost'],
			metrics: { region: 'specialised areas', evidence: 'injuries' },
			scene: { entities: injuries() }
		},
		{
			short: 'EEG and fMRI',
			chapter: 'prove',
			title: 'How we know, 2: listening to living brains',
			body: [
				'An <b>EEG</b> (electroencephalogram) records the brain’s electrical rhythms through electrodes on the scalp. It is fast and painless, and doctors use it to study sleep and epilepsy. But it cannot pinpoint where deep activity happens.',
				'<b>fMRI</b> (functional magnetic resonance imaging) shows where blood oxygen rises. Busy areas draw more oxygen-rich blood, so the scan maps which parts work harder during a task.'
			],
			callout: {
				kind: 'warn',
				text: 'A bright spot on a scan means more activity than usual there, not that the rest of the brain is idle. The brain is active all the time.'
			},
			changes: [
				'− table',
				'+ EEG traces: awake and deep sleep',
				'+ an fMRI-style map with the back of the brain lit'
			],
			metrics: { region: 'specialised areas', evidence: 'injuries, EEG, fMRI' },
			scene: { entities: scans() }
		},
		{
			short: 'Gage explained',
			chapter: 'insight',
			title: 'What the rod destroyed',
			body: [
				'Reconstructions of Gage’s skull show the rod destroyed much of the front of his frontal lobe, mainly on the left: the <b>prefrontal cortex</b>. Later patients with damage there show the same pattern: intelligence and memory largely intact, but trouble planning, controlling impulses and judging social situations.',
				'Gage’s story has been retold with exaggeration. Historians now think he later held steady work as a coach driver, so he may have partly recovered.'
			],
			changes: [
				'− scans',
				'+ the side view with the prefrontal area marked',
				'+ the rod’s path again'
			],
			metrics: { region: 'prefrontal cortex', evidence: 'injuries, EEG, fMRI' },
			scene: { entities: gageExplained() }
		},
		{
			short: 'Networks',
			chapter: 'insight',
			title: 'No one is left-brained or right-brained',
			body: [
				'Areas specialise, but no task uses one area alone. Reading this sentence involves vision at the back, language areas on the left side, attention at the front and more, all linked by white-matter fibres. The brain works as <b>connected networks</b>.',
				'Some abilities do lean to one side, such as language to the left in most people. But a 2013 study of brain scans from more than 1,000 people found no sign that some people use their left half more and others their right.'
			],
			callout: {
				kind: 'warn',
				text: '“Left-brained (logical)” and “right-brained (creative)” people are a myth, like the idea that we use only 10 % of our brain.'
			},
			changes: ['− rod', '+ a network of linked areas across the brain'],
			metrics: { region: 'networks', evidence: 'injuries, EEG, fMRI' },
			scene: { entities: network() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li><b>Forebrain:</b> cerebrum (cortex of grey matter, four lobes, joined by the corpus callosum), thalamus (relay), hypothalamus (temperature, hunger, thirst, hormones), limbic system (emotion, memory).</li><li><b>Midbrain:</b> corpora quadrigemina; seeing and hearing reflexes.</li><li><b>Hindbrain:</b> pons (links), cerebellum (coordination, balance), medulla (breathing, heart, blood pressure).</li><li>Midbrain + hindbrain = <b>brain stem</b> (NCERT; elsewhere: midbrain, pons and medulla).</li><li>Evidence: injuries (Gage, Broca), EEG, fMRI. The brain works as networks.</li></ul>',
				'In real life: after a stroke, the symptoms tell doctors which area is affected, using exactly this map.'
			],
			callout: {
				kind: 'next',
				text: 'Next: inside the eye, and why colours vanish by moonlight.'
			},
			changes: ['− network', '+ the labelled midline view, three regions coloured'],
			metrics: { region: 'fore · mid · hind', evidence: 'injuries, EEG, fMRI' },
			scene: { entities: recap() }
		}
	],
	quiz: [
		{
			kind: 'choice',
			question:
				'A person’s body temperature control is badly disturbed after a small injury deep in the brain. Which part is most likely damaged?',
			choices: [
				{ text: 'The cerebellum' },
				{ text: 'The hypothalamus', correct: true },
				{ text: 'The occipital lobe' },
				{ text: 'The corpus callosum' }
			],
			explain:
				'The hypothalamus contains the centres that regulate body temperature, hunger and thirst.'
		},
		{
			kind: 'choice',
			question:
				'After a night of heavy drinking, someone sways and cannot walk in a straight line. Which part of the brain is alcohol affecting most here?',
			choices: [
				{ text: 'The medulla' },
				{ text: 'The pituitary gland' },
				{ text: 'The thalamus' },
				{ text: 'The cerebellum', correct: true }
			],
			explain:
				'The cerebellum coordinates movement and balance, so impairing it causes swaying and clumsy steps.'
		},
		{
			kind: 'choice',
			question:
				'Which statement about “left-brained” and “right-brained” people is supported by brain-scan evidence?',
			choices: [
				{ text: 'Creative people use mostly their right hemisphere' },
				{ text: 'Logical people use mostly their left hemisphere' },
				{
					text: 'People do not divide into left- or right-brained types; tasks use networks across both halves',
					correct: true
				}
			],
			explain:
				'Some functions lean to one side, but a large scan study found no evidence that individuals are left- or right-brain dominant overall.'
		}
	]
};

export default lesson;
