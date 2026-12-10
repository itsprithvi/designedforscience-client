import type { Entity } from '@dfs/engine';
import { heart } from '@dfs/kit-bio-2d';
import { circle, panel, polygon, rect, segment, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Course map: curriculum/zoology/README.md, module 06, `heart-in-detail`.
 * NCERT (Class 11, Body Fluids and Circulation): the heart is myogenic.
 * Nodal tissue: SA node in the right upper corner of the right atrium; AV
 * node in the lower left corner of the right atrium near the
 * atrio-ventricular septum; AV bundle (bundle of His) through the top of
 * the interventricular septum, dividing into right and left bundle
 * branches, which give minute Purkinje fibres through the ventricular
 * muscle. The SA node generates about 70–75 action potentials a minute and
 * is the pacemaker. Cardiac cycle about 0.8 s at 72 beats a minute; stroke
 * volume about 70 mL; cardiac output about 5 L a minute (72 × 70 mL).
 * Atrial systole raises ventricular filling by about 30 %. Lub: AV valves
 * close at the start of ventricular systole; dub: semilunar valves close at
 * its end. ECG: P wave = depolarisation of the atria; QRS = depolarisation
 * of the ventricles, starting their contraction; T wave = return of the
 * ventricles to normal (repolarisation); the end of T marks the end of
 * systole. Phase lengths at 0.8 s (standard textbook values): atrial
 * systole 0.1 s, ventricular systole 0.3 s, joint diastole 0.4 s. The AV
 * node delays the impulse by about a tenth of a second.
 * Hearts: fishes 2 chambers (single circulation); amphibians and most
 * reptiles 3 (two atria, one ventricle; incomplete double circulation;
 * reptiles other than crocodiles have a partial septum); crocodiles, birds
 * and mammals 4. A transplanted heart has no nerve connections and still
 * beats.
 * Built here from generic shapes: the conduction system drawn over the
 * kit's heart (local points in the heart's own frame, front view: the
 * body's right is on the viewer's left), the timeline, the ECG traces and
 * the four chamber diagrams.
 */

type Entities = Record<string, Entity>;
const T = (x: number, y: number, s: string, size = 16, o: Record<string, unknown> = {}) =>
	text(x, y, s, { size, ...o });
const arrow = (x1: number, y1: number, x2: number, y2: number, tone = 'ink', width = 3) =>
	segment(x1, y1, x2, y2, { arrow: 'end', width, tone: tone as never });

// ── The conduction system over the kit's heart ──────────────────────────────
const HX = 330;
const HY = 230;
const HS = 0.9;
const P = (lx: number, ly: number): [number, number] => [HX + lx * HS, HY + ly * HS];
const line = (pts: [number, number][], tone = 'given', width = 4) =>
	polygon(
		pts.flatMap(([x, y]) => [x, y]),
		{ open: true, tone: tone as never, width }
	);
const SA = P(-60, -46);
const AV = P(-46, 6);
function conduction(stage: number, labelled = true): Entities {
	const e: Entities = {};
	const lead = (lx: number, ly: number, to: [number, number]) =>
		segment(lx, ly, to[0], to[1], { width: 1.5, tone: 'muted' });
	e.sa = circle(SA[0], SA[1], 9, { tone: 'given', filled: true });
	if (labelled) {
		e.saL = T(175, 110, 'SA node (pacemaker)', 15, { anchor: 'end', tone: 'given' });
		e.saP = lead(180, 115, SA);
	}
	if (stage >= 2) {
		e.spread1 = arrow(SA[0] + 4, SA[1] + 12, AV[0] - 2, AV[1] - 14, 'given', 2.5);
		e.spread2 = arrow(SA[0] + 10, SA[1], P(70, -20)[0], P(70, -20)[1], 'given', 2.5);
		e.av = circle(AV[0], AV[1], 9, { tone: 'given', filled: true });
		if (labelled) {
			e.avL = T(175, 236, 'AV node (delay)', 15, { anchor: 'end', tone: 'given' });
			e.avP = lead(180, 238, AV);
		}
	}
	if (stage >= 3) {
		e.his = line([AV, P(-14, 22), P(0, 40)]);
		e.rb = line([P(0, 40), P(-18, 90), P(-6, 145)]);
		e.lb = line([P(0, 40), P(18, 80), P(26, 140)]);
		e.pkR = line([P(-6, 145), P(-42, 136), P(-80, 116), P(-102, 80)], 'given', 3);
		e.pkL = line([P(26, 140), P(62, 154), P(88, 132), P(104, 80)], 'given', 3);
		if (labelled) {
			e.hisL = T(175, 320, 'bundle of His', 15, { anchor: 'end', tone: 'given' });
			e.hisP = lead(180, 318, P(-22, 18));
			e.pkLL = T(560, 330, 'Purkinje fibres', 15, { anchor: 'start', tone: 'given' });
			e.pkP = lead(555, 330, P(92, 124));
		}
	}
	return e;
}
function heartWith(stage: number, extra: Entities = {}, beat = 0): Entities {
	return {
		h: heart(HX, HY, { s: HS, beat, hide: ['venaCava', 'pulmonaryVein'] }),
		...conduction(stage),
		...extra
	};
}

// ── ECG traces ──────────────────────────────────────────────────────────────
function ecgBeat(pts: number[], bx: number, p: number, base: number, amp: number) {
	const k = amp / 100;
	const at = (f: number, dy: number) => pts.push(bx + f * p, base + dy * k);
	at(0, 0);
	at(0.04, -9);
	at(0.08, -12);
	at(0.12, -9);
	at(0.15, 0);
	at(0.2, 0);
	at(0.22, 8);
	at(0.245, -100);
	at(0.27, 22);
	at(0.29, 0);
	at(0.38, 0);
	at(0.44, -16);
	at(0.5, -22);
	at(0.56, -14);
	at(0.62, 0);
}
function ecgPts(x0: number, x1: number, base: number, period: number, amp: number, offset = 20) {
	const pts: number[] = [x0, base];
	for (let bx = x0 + offset; bx + period * 0.65 < x1; bx += period)
		ecgBeat(pts, bx, period, base, amp);
	pts.push(x1, base);
	return pts;
}

// ── Step 6: the cardiac cycle (slider) ──────────────────────────────────────
const TL = { x: 470, y: 120, w: 300 };
const tx = (t: number) => TL.x + (t / 0.8) * TL.w;
function cycle(time: number) {
	const t = Math.max(0, Math.min(0.8, Math.round(time * 20) / 20));
	const phase = t < 0.1 ? 'atria' : t < 0.4 ? 'ventricles' : 'rest';
	const name =
		phase === 'atria'
			? 'atrial systole'
			: phase === 'ventricles'
				? 'ventricular systole'
				: 'joint diastole';
	return {
		scene: {
			entities: {
				h: heart(230, 225, {
					s: 0.85,
					beat: phase === 'ventricles' ? 1 : 0,
					arrows: true,
					highlight:
						phase === 'atria'
							? ['rightAtrium', 'leftAtrium']
							: phase === 'ventricles'
								? ['rightVentricle', 'leftVentricle']
								: undefined
				}),
				b1: rect(tx(0), TL.y, tx(0.1) - tx(0), 40, { tone: 'given', fill: 0.5, width: 1.5 }),
				b2: rect(tx(0.1), TL.y, tx(0.4) - tx(0.1), 40, { tone: 'error', fill: 0.4, width: 1.5 }),
				b3: rect(tx(0.4), TL.y, tx(0.8) - tx(0.4), 40, { tone: 'blue', fill: 0.2, width: 1.5 }),
				t0: T(tx(0), TL.y + 62, '0', 14, { bold: false }),
				t4: T(tx(0.4), TL.y + 62, '0.4', 14, { bold: false }),
				t8: T(tx(0.8), TL.y + 62, '0.8 s', 14, { bold: false }),
				mk: segment(tx(t), TL.y - 14, tx(t), TL.y + 54, { width: 4, tone: 'ink' }),
				lg1: T(TL.x, 240, 'atria squeeze: 0.1 s', 15, { anchor: 'start', tone: 'given' }),
				lg2: T(TL.x, 268, 'ventricles squeeze: 0.3 s', 15, { anchor: 'start', tone: 'error' }),
				lg3: T(TL.x, 296, 'all relax and fill: 0.4 s', 15, { anchor: 'start', tone: 'blue' }),
				now: T(620, 370, name, 15)
			} as Entities
		},
		metrics: { time: `${t.toFixed(2)} s of 0.8 s`, phase: name }
	};
}

// ── Step 7: lub, dub and the output ─────────────────────────────────────────
function output(): Entities {
	return {
		b1: rect(tx(0), TL.y, tx(0.1) - tx(0), 40, { tone: 'given', fill: 0.5, width: 1.5 }),
		b2: rect(tx(0.1), TL.y, tx(0.4) - tx(0.1), 40, { tone: 'error', fill: 0.4, width: 1.5 }),
		b3: rect(tx(0.4), TL.y, tx(0.8) - tx(0.4), 40, { tone: 'blue', fill: 0.2, width: 1.5 }),
		t0: T(tx(0), TL.y + 62, '0', 14, { bold: false }),
		t4: T(tx(0.4), TL.y + 62, '0.4', 14, { bold: false }),
		t8: T(tx(0.8), TL.y + 62, '0.8 s', 14, { bold: false }),
		lub: arrow(tx(0.1), 60, tx(0.1), 112, 'accent'),
		lubL: T(tx(0.1), 45, '“lub”', 17, { tone: 'accent' }),
		dub: arrow(tx(0.4), 60, tx(0.4), 112, 'accent'),
		dubL: T(tx(0.4), 45, '“dub”', 17, { tone: 'accent' }),
		lubN: T(250, 110, 'lub: AV valves shut', 16, { tone: 'accent' }),
		lubN2: T(250, 134, 'as the ventricles start to squeeze', 15, { bold: false }),
		dubN: T(250, 190, 'dub: semilunar valves shut', 16, { tone: 'accent' }),
		dubN2: T(250, 214, 'as the ventricles relax', 15, { bold: false }),
		p: panel(
			110,
			270,
			580,
			['each beat: stroke volume about 70 mL', '72 beats × 70 mL ≈ 5000 mL ≈ 5 L a minute'],
			{ size: 17, lineH: 40, title: 'CARDIAC OUTPUT AT REST', highlight: 1 }
		)
	};
}

// ── Step 8: the waves ───────────────────────────────────────────────────────
function waves(): Entities {
	const pts: number[] = [60];
	pts.push(270);
	ecgBeat(pts, 120, 420, 270, 180);
	pts.push(740, 270);
	return {
		tr: polygon(pts, { open: true, tone: 'error', width: 3.5 }),
		pW: T(120 + 0.08 * 420, 225, 'P', 20, { tone: 'given' }),
		pN: T(120 + 0.08 * 420, 330, 'atria fire', 15, { tone: 'given' }),
		qrs: T(120 + 0.245 * 420, 70, 'QRS', 20, { tone: 'error' }),
		qrsN: T(120 + 0.245 * 420, 350, 'ventricles fire', 15, { tone: 'error' }),
		tW: T(120 + 0.5 * 420, 210, 'T', 20, { tone: 'blue' }),
		tN: T(120 + 0.5 * 420, 330, 'ventricles recover', 15, { tone: 'blue' }),
		el: T(620, 120, 'electrodes on the skin', 15, { bold: false }),
		el2: T(620, 144, 'pick up the heart’s', 15, { bold: false }),
		el3: T(620, 168, 'electrical activity', 15, { bold: false })
	};
}

// ── Step 9: reading the rate (slider) ───────────────────────────────────────
function rate(bpm: number) {
	const r = Math.max(40, Math.min(180, Math.round(bpm)));
	const gap = 60 / r;
	const pxs = 170; // pixels per second, 4 s shown
	return {
		scene: {
			entities: {
				tr: polygon(ecgPts(60, 740, 240, gap * pxs, 110, 10), {
					open: true,
					tone: 'error',
					width: 3
				}),
				ax: segment(60, 290, 740, 290, { width: 1.5, tone: 'muted' }),
				a0: T(60, 310, '0 s', 14, { bold: false }),
				a4: T(740, 310, '4 s', 14, { bold: false }),
				p: panel(
					170,
					340,
					460,
					[`R to R: ${gap.toFixed(2)} s → 60 ÷ ${gap.toFixed(2)} = ${r} a minute`],
					{ size: 17 }
				)
			} as Entities
		},
		metrics: { time: `R–R ${gap.toFixed(2)} s`, phase: `${r} beats a minute` }
	};
}

// ── Step 10: other hearts ───────────────────────────────────────────────────
function hearts(): Entities {
	const e: Entities = {};
	const cols: [string, string, string][] = [
		['fish', '2 chambers', 'single circulation'],
		['frog', '3 chambers', 'some mixing'],
		['lizard, snake', '3, part-wall', 'less mixing'],
		['crocodile, bird, mammal', '4 chambers', 'two separate ventricles']
	];
	cols.forEach(([name, n, note], i) => {
		const x = 30 + i * 190;
		const cx = x + 85;
		e[`n${i}`] = T(cx, 70, name, 15);
		e[`c${i}`] = T(cx, 330, n, 15, { tone: 'accent' });
		e[`m${i}`] = T(cx, 356, note, 14, { bold: false });
	});
	// fish
	e.fa = rect(85, 110, 60, 60, { tone: 'blue', fill: 0.3, width: 2 });
	e.fv = rect(80, 180, 70, 100, { tone: 'blue', fill: 0.3, width: 2.5 });
	// frog
	e.ga1 = rect(240, 110, 64, 60, { tone: 'blue', fill: 0.3, width: 2 });
	e.ga2 = rect(316, 110, 64, 60, { tone: 'error', fill: 0.3, width: 2 });
	e.gv = rect(240, 180, 140, 100, { tone: 'unknown', fill: 0.3, width: 2.5 });
	// lizard
	e.la1 = rect(430, 110, 64, 60, { tone: 'blue', fill: 0.3, width: 2 });
	e.la2 = rect(506, 110, 64, 60, { tone: 'error', fill: 0.3, width: 2 });
	e.lv = rect(430, 180, 140, 100, { tone: 'unknown', fill: 0.3, width: 2.5 });
	e.ls = segment(500, 280, 500, 225, { width: 4, tone: 'accent' });
	// four chambers (front view: body's right on the viewer's left)
	e.ma1 = rect(620, 110, 64, 60, { tone: 'blue', fill: 0.3, width: 2 });
	e.ma2 = rect(696, 110, 64, 60, { tone: 'error', fill: 0.3, width: 2 });
	e.mv1 = rect(620, 180, 68, 100, { tone: 'blue', fill: 0.3, width: 2.5 });
	e.mv2 = rect(692, 180, 68, 100, { tone: 'error', fill: 0.3, width: 2.5 });
	e.key = T(400, 405, 'blue = oxygen-poor, red = oxygen-rich, violet = mixed (map colours)', 14, {
		tone: 'muted'
	});
	return e;
}

const lesson: LessonInput = {
	id: 'heart-in-detail',
	title: 'The cardiac cycle and the ECG',
	summary:
		'The heart starts its own beat. Follow the signal from the SA node through the AV node, bundle of His and Purkinje fibres, time one 0.8-second cardiac cycle, and learn to read the P, QRS and T waves of an ECG.',
	level: 'intermediate',
	minutes: 11,
	version: 1,
	requires: ['heart', 'muscle-and-nervous-tissue'],
	metrics: [
		{ key: 'time', label: 'Time' },
		{ key: 'phase', label: 'What is happening' }
	],
	goals: [
		{ text: 'Explain why the heart is called myogenic', step: 2 },
		{ text: 'Trace the impulse from the SA node to the Purkinje fibres', step: 5 },
		{ text: 'Describe the phases of the cardiac cycle and their timing', step: 6 },
		{ text: 'Calculate cardiac output from stroke volume and heart rate', step: 7 },
		{ text: 'Say what the P wave, QRS complex and T wave show', step: 8 },
		{ text: 'Compare the hearts of fish, amphibians, reptiles, birds and mammals', step: 10 }
	],
	steps: [
		{
			short: 'An ECG strip',
			chapter: 'problem',
			title: 'What is a doctor reading on an ECG strip?',
			body: [
				'In a hospital or a health check-up, stickers go on your chest, wrists and ankles, and a machine prints a wavy line. A doctor glances at it and says “normal rhythm”, or “let’s look at this”.',
				'The line repeats with every heartbeat: a small bump, a tall spike, another bump. What is each part telling the doctor?'
			],
			changes: ['+ an ECG trace of three beats'],
			metrics: { time: '?', phase: '?' },
			scene: {
				entities: {
					tr: polygon(ecgPts(60, 740, 230, 230, 120, 40), { open: true, tone: 'error', width: 3 }),
					q1: T(400, 360, 'small bump, tall spike, bump… what are they?', 18, { tone: 'unknown' })
				}
			}
		},
		{
			short: 'It beats itself',
			chapter: 'explore',
			title: 'The heart starts its own beat',
			body: [
				'A frog’s heart taken out and kept in a salt solution goes on beating for some time. A transplanted human heart has had all its nerves cut, yet it beats in its new body.',
				'So the beat does not come from the brain. It starts in the heart’s own muscle: the heart is <b>myogenic</b> (<i>myo-</i> = muscle, <i>-genic</i> = arising from). Nerves and hormones only speed it up or slow it down.'
			],
			changes: ['− ECG', '+ the heart, without its nerves'],
			metrics: { time: '?', phase: 'beats by itself' },
			scene: {
				entities: {
					h: heart(HX, HY, { s: HS, hide: ['venaCava', 'pulmonaryVein'] }),
					n: T(640, 200, 'no nerves needed', 18, { tone: 'accent' }),
					n2: T(640, 228, 'to start each beat', 16, { bold: false })
				}
			}
		},
		{
			short: 'The pacemaker',
			chapter: 'explore',
			title: 'A patch of special muscle sets the pace',
			body: [
				'In the upper wall of the right atrium sits a small patch of specialised heart muscle, the <b>sinoatrial (SA) node</b>. Its cells fire on their own, about 70–75 times a minute at rest, faster than any other part of the heart.',
				'Each firing spreads as an electrical wave across both atria, which then squeeze. Because the SA node fires first, it sets the rhythm for everything else: it is the <b>pacemaker</b>.'
			],
			callout: {
				kind: 'warn',
				text: 'The SA node and the rest of this wiring are specialised muscle cells, not nerves. That is why a heart with its nerves cut still beats.'
			},
			changes: ['+ the SA node in the right atrium'],
			metrics: { time: '0 s', phase: 'SA node fires' },
			scene: { entities: heartWith(1) }
		},
		{
			short: 'A short delay',
			chapter: 'derive',
			title: 'The AV node holds the signal back',
			body: [
				'The wave across the atria reaches the <b>atrioventricular (AV) node</b>, low in the right atrium near the wall between the chambers. A layer of non-conducting tissue separates atria from ventricles, so this node is normally the only way through.',
				'The AV node delays the signal by about a tenth of a second. Why? So the atria finish squeezing their blood into the ventricles before the ventricles start.'
			],
			changes: ['+ the wave spreading across the atria', '+ the AV node'],
			metrics: { time: 'about 0.1 s', phase: 'signal held at the AV node' },
			scene: { entities: heartWith(2) }
		},
		{
			short: 'Down the septum',
			chapter: 'explore',
			title: 'Down the septum, then up the walls',
			body: [
				'From the AV node, the <b>bundle of His</b> runs into the septum and splits into right and left branches. They run down to the tip of the heart (the apex) and spread up the ventricle walls as fine <b>Purkinje fibres</b>.',
				'So the ventricles squeeze from the apex upwards, pushing blood up towards the arteries, the way you squeeze toothpaste from the bottom of the tube.'
			],
			changes: ['+ the bundle of His and its branches', '+ Purkinje fibres in the ventricle walls'],
			metrics: { time: 'about 0.1–0.2 s', phase: 'ventricles activated' },
			scene: { entities: heartWith(3) }
		},
		{
			short: 'One cycle',
			chapter: 'explore',
			title: 'One heartbeat: about 0.8 seconds',
			body: [
				'Drag the slider through one beat. At 72 beats a minute, one <b>cardiac cycle</b> takes about 0.8 s. The atria squeeze first (<b>atrial systole</b>, 0.1 s), then the ventricles (<b>ventricular systole</b>, 0.3 s), then everything relaxes and fills (<b>joint diastole</b>, 0.4 s).',
				'Most filling of the ventricles happens passively during diastole; atrial systole tops them up by about 30 %. <i>Systole</i> means contraction; <i>diastole</i>, relaxation.'
			],
			changes: [
				'− conduction drawing',
				'+ the heart beating',
				'+ a 0.8 s timeline',
				'+ slider: time'
			],
			metrics: cycle(0).metrics,
			interact: {
				kind: 'slider',
				controls: [
					{ key: 't', label: 'Time in the cycle (s)', min: 0, max: 0.8, step: 0.05, value: 0 }
				]
			},
			scene: cycle(0).scene,
			live: (v) => {
				const n = Number(v.t);
				return cycle(Number.isFinite(n) ? n : 0);
			}
		},
		{
			short: 'Sounds and output',
			chapter: 'explore',
			title: 'Where “lub” and “dub” fall, and how much is pumped',
			body: [
				'“Lub” comes at the start of ventricular systole, when the AV valves (tricuspid and bicuspid) slam shut. “Dub” comes at its end, when the semilunar valves close.',
				'Each squeeze of a ventricle pushes out about 70 mL: the <b>stroke volume</b>. Stroke volume × heart rate = <b>cardiac output</b>: about 72 × 70 mL ≈ 5 litres a minute at rest, from each ventricle.'
			],
			callout: {
				kind: 'concept',
				text: 'Training makes the heart stronger, so it pushes out more per beat. That is why many athletes have a slow resting heart rate: they need fewer beats for the same output.'
			},
			changes: ['− heart', '+ the timeline with the two sounds', '+ card: cardiac output'],
			metrics: { time: '0.1 s and 0.4 s', phase: 'about 5 L a minute' },
			scene: { entities: output() }
		},
		{
			short: 'P, QRS, T',
			chapter: 'explore',
			title: 'An ECG records the electrical wave',
			body: [
				'Each muscle cell, as it is activated, has its charge reversed; this is called <b>depolarisation</b>. Electrodes on the skin pick up the total of millions of cells doing this. That record is the <b>electrocardiogram</b>, ECG.',
				'The <b>P wave</b> is the atria depolarising, just before they squeeze. The <b>QRS complex</b> is the ventricles depolarising, starting their squeeze. The <b>T wave</b> is the ventricles recovering (<b>repolarisation</b>); its end marks the end of systole.'
			],
			changes: ['− timeline', '+ one ECG beat, P, QRS and T named'],
			metrics: { time: 'one beat', phase: 'P → QRS → T' },
			scene: { entities: waves() }
		},
		{
			short: 'Reading the rate',
			chapter: 'technique',
			title: 'Count the spikes to get the rate',
			body: [
				'Drag the slider. Each QRS spike is one beat, so the gap from one R peak to the next gives the heart rate: rate per minute = 60 ÷ gap in seconds. A gap of 0.8 s means 75 a minute.',
				'Doctors also check that every QRS has a P wave before it, that the gaps are even, and that the waves have the usual shape. Changes can point to rhythm problems or to damaged heart muscle.'
			],
			changes: ['− single beat', '+ a 4-second strip', '+ slider: heart rate'],
			metrics: rate(75).metrics,
			interact: {
				kind: 'slider',
				controls: [
					{ key: 'bpm', label: 'Heart rate (per minute)', min: 40, max: 180, step: 1, value: 75 }
				]
			},
			scene: rate(75).scene,
			live: (v) => rate(Number(v.bpm) || 75)
		},
		{
			short: 'Other hearts',
			chapter: 'insight',
			title: 'Two, three or four chambers',
			body: [
				'A fish heart has <b>two</b> chambers, an atrium and a ventricle, and blood passes it once per trip: <b>single circulation</b>. Frogs and most reptiles have <b>three</b>: two atria and one ventricle, where some oxygen-rich and oxygen-poor blood mix. In lizards and snakes a partial wall reduces the mixing.',
				'Crocodiles, birds and mammals have <b>four</b>, with a complete wall between the ventricles. (Crocodiles can still send some blood past the lungs, through a link between their two aortas.) In birds and mammals the two kinds of blood do not mix, and that richer supply helps them keep up their high, steady body heat.'
			],
			changes: ['− ECG', '+ four heart plans side by side'],
			metrics: { time: '?', phase: '2, 3 or 4 chambers' },
			scene: { entities: hearts() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>The heart is <b>myogenic</b>: the <b>SA node</b> (pacemaker) fires about 70–75 times a minute.</li><li>Path: SA node → atria → <b>AV node</b> (delay) → <b>bundle of His</b> → bundle branches → <b>Purkinje fibres</b>.</li><li>Cycle ≈ 0.8 s: atrial systole 0.1, ventricular systole 0.3, joint diastole 0.4.</li><li>Lub = AV valves close; dub = semilunar valves close.</li><li>Cardiac output = stroke volume × rate ≈ 70 mL × 72 ≈ 5 L a minute.</li><li>ECG: <b>P</b> atria depolarise, <b>QRS</b> ventricles depolarise, <b>T</b> ventricles repolarise.</li></ul>',
				'Exam words: myogenic, nodal tissue, sinoatrial node, atrioventricular node, bundle of His, Purkinje fibres, cardiac cycle, systole, diastole, stroke volume, cardiac output, electrocardiogram, depolarisation, repolarisation.'
			],
			callout: {
				kind: 'next',
				text: 'Next: what goes wrong. Why high blood pressure is a “silent killer”, and how a heart attack differs from a cardiac arrest.'
			},
			changes: ['− chamber diagrams', '+ the heart with its conduction system as a revision card'],
			metrics: { time: 'about 0.8 s a beat', phase: 'about 5 L a minute' },
			scene: { entities: heartWith(3) }
		}
	],
	quiz: [
		{
			kind: 'number',
			question:
				'On an ECG, the R peaks are 0.6 s apart. What is the heart rate in beats per minute?',
			answer: 100,
			tolerance: 0,
			unit: 'per minute',
			explain: 'Rate = 60 ÷ 0.6 = 100 beats a minute.'
		},
		{
			kind: 'choice',
			question: 'Why does the impulse pause briefly at the AV node?',
			choices: [
				{ text: 'To let the SA node recharge' },
				{ text: 'So the atria finish emptying before the ventricles contract', correct: true },
				{ text: 'Because the nerve from the brain is slow' },
				{ text: 'So the semilunar valves can open' }
			],
			explain:
				'The delay of about a tenth of a second gives the atria time to top up the ventricles.'
		},
		{
			kind: 'choice',
			question: 'Which part of the ECG shows the ventricles being activated?',
			choices: [
				{ text: 'The P wave' },
				{ text: 'The T wave' },
				{ text: 'The QRS complex', correct: true },
				{ text: 'The flat line between beats' }
			],
			explain:
				'The QRS complex records the depolarisation of the ventricles, which starts their contraction.'
		},
		{
			kind: 'choice',
			question: 'A heart transplant patient’s new heart has no nerve connections. What happens?',
			choices: [
				{ text: 'It beats, because the SA node in the heart starts each beat', correct: true },
				{ text: 'It cannot beat until nerves regrow' },
				{ text: 'It needs an artificial pacemaker in every case' },
				{ text: 'It beats only when the person exercises' }
			],
			explain:
				'The heart is myogenic: its own pacemaker tissue starts each beat; nerves only adjust the rate.'
		}
	]
};

export default lesson;
