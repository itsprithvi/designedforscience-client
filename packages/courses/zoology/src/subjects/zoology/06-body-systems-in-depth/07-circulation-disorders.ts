import type { Entity } from '@dfs/engine';
import { bodyOutline, heart } from '@dfs/kit-bio-2d';
import { circle, panel, polygon, rect, segment, table, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Course map: curriculum/zoology/README.md, module 06, `circulation-disorders`.
 * NCERT (Class 11, Body Fluids and Circulation, Disorders of the
 * circulatory system): hypertension when repeated readings are 140/90 mmHg
 * or higher; it leads to heart disease and affects brain and kidney.
 * Coronary artery disease (atherosclerosis): deposits of calcium, fat,
 * cholesterol and fibrous tissue narrow the arteries supplying the heart
 * muscle. Angina pectoris: acute chest pain when not enough oxygen reaches
 * the heart muscle. Heart failure: the heart does not pump blood well
 * enough for the body’s needs; “congestive” because congestion of the lungs
 * is a main symptom. Heart failure is not the same as cardiac arrest (the
 * heart stops beating) or a heart attack (heart muscle suddenly damaged by
 * an inadequate blood supply).
 * ACC/AHA 2017: normal < 120 and < 80; elevated 120–129 and < 80; stage 1
 * 130–139 or 80–89; stage 2 ≥ 140 or ≥ 90. WHO 2021 guidance diagnoses
 * hypertension at ≥ 140 and/or ≥ 90.
 * Cardiac arrest is most often caused by ventricular fibrillation; a
 * defibrillator shock stops the chaotic activity so the SA node can take
 * over again. CPR guidelines (AHA, ERC): compressions 100–120 a minute in
 * the centre of the chest. A heart attack is most often a clot forming on
 * a ruptured plaque in a coronary artery.
 * Step 4 shows the opening's area left as (1 − narrowing)² of the original,
 * narrowing measured across the diameter: geometry, not a flow model.
 * Built here from generic shapes: the blood-pressure bars, the artery cross
 * section, the coronary arteries drawn over the kit's heart (front view,
 * local points), the normal and fibrillation traces, the CPR sequence and
 * the two-pump failure picture.
 */

type Entities = Record<string, Entity>;
const T = (x: number, y: number, s: string, size = 16, o: Record<string, unknown> = {}) =>
	text(x, y, s, { size, ...o });
const arrow = (x1: number, y1: number, x2: number, y2: number, tone = 'ink', width = 3) =>
	segment(x1, y1, x2, y2, { arrow: 'end', width, tone: tone as never });

// ── Step 2: categories (sliders) ────────────────────────────────────────────
const BY = (mm: number) => 410 - mm * 1.7;
function categories(sys: number, dia: number) {
	const s = Math.max(90, Math.min(190, Math.round(sys)));
	const d = Math.max(50, Math.min(120, Math.round(dia)));
	const aha =
		s >= 140 || d >= 90
			? 'stage 2 hypertension'
			: s >= 130 || d >= 80
				? 'stage 1 hypertension'
				: s >= 120
					? 'elevated'
					: 'normal';
	const ncert = s >= 140 || d >= 90 ? 'hypertension' : 'below 140/90';
	return {
		scene: {
			entities: {
				sb: rect(100, BY(s), 90, BY(0) - BY(s), { tone: 'error', fill: 0.45, width: 2 }),
				sbL: T(145, 430, `squeeze ${s}`, 15, { tone: 'error' }),
				db: rect(240, BY(d), 90, BY(0) - BY(d), { tone: 'blue', fill: 0.35, width: 2 }),
				dbL: T(285, 430, `rest ${d}`, 15, { tone: 'blue' }),
				l140: segment(90, BY(140), 200, BY(140), { width: 2, tone: 'ink', dashed: true }),
				l140L: T(85, BY(140), '140', 14, { anchor: 'end' }),
				l130: segment(90, BY(130), 200, BY(130), { width: 1.5, tone: 'muted', dashed: true }),
				l130L: T(85, BY(130) + 4, '130', 14, { anchor: 'end', tone: 'muted' }),
				l90: segment(230, BY(90), 340, BY(90), { width: 2, tone: 'ink', dashed: true }),
				l90L: T(350, BY(90), '90', 14, { anchor: 'start' }),
				l80: segment(230, BY(80), 340, BY(80), { width: 1.5, tone: 'muted', dashed: true }),
				l80L: T(350, BY(80) + 4, '80', 14, { anchor: 'start', tone: 'muted' }),
				read: T(215, 50, `${s}/${d} mmHg`, 24),
				p: panel(420, 120, 360, ['NCERT, WHO (140/90):', ncert, 'AHA 2017 (130/80):', aha], {
					size: 16,
					lineH: 34,
					highlight: 3
				})
			} as Entities
		},
		metrics: { bp: `${s}/${d} mmHg`, label: aha }
	};
}

// ── Step 3: silent damage ───────────────────────────────────────────────────
function silent(): Entities {
	return {
		b: bodyOutline(240, 225, {
			highlight: ['brain', 'heart', 'kidneys'],
			labels: ['brain', 'heart', 'kidneys']
		}),
		p: panel(
			470,
			80,
			310,
			[
				'heart: works harder,',
				'its wall thickens',
				'arteries: walls damaged',
				'brain: risk of stroke',
				'kidneys: filters damaged'
			],
			{ size: 16, lineH: 34, title: 'YEARS OF EXTRA PRESSURE' }
		),
		n: T(625, 330, 'none of this hurts at first', 17, { tone: 'accent' })
	};
}

// ── Step 4: plaque (slider) ─────────────────────────────────────────────────
function plaque(pct: number) {
	const n = Math.max(0, Math.min(90, Math.round(pct / 5) * 5)) / 100;
	const r = 110 * (1 - n);
	const area = Math.round((1 - n) ** 2 * 100);
	return {
		scene: {
			entities: {
				wall: circle(230, 225, 140, { tone: 'error', width: 8 }),
				pl: circle(230, 225, 125, { tone: 'given', filled: true }),
				lu: circle(230 + 15 * n, 225 - 15 * n, Math.max(r, 2), { tone: 'error', filled: true }),
				wallL: T(230, 60, 'artery wall', 15, { tone: 'error' }),
				plL: T(470, 330, 'plaque: fat, cholesterol,', 15, { anchor: 'start', tone: 'given' }),
				plL2: T(470, 354, 'calcium, fibrous tissue', 15, { anchor: 'start', tone: 'given' }),
				p: panel(
					470,
					120,
					300,
					[`narrowed by ${Math.round(n * 100)} %`, `opening left: ${area} % of its area`],
					{
						size: 17,
						lineH: 38,
						highlight: 1
					}
				)
			} as Entities
		},
		metrics: { bp: '?', label: `opening ${area} % of normal` }
	};
}

// ── Coronary arteries over the heart ────────────────────────────────────────
const HX = 290;
const HY = 230;
const HS = 0.9;
const P = (lx: number, ly: number) => [HX + lx * HS, HY + ly * HS];
const path = (pts: number[][], tone = 'error', width = 5) =>
	polygon(
		pts.flatMap(([x, y]) => [x!, y!]),
		{ open: true, tone: tone as never, width }
	);
function coronary(blocked: boolean): Entities {
	const e: Entities = {
		h: heart(HX, HY, { s: HS, hide: ['venaCava', 'pulmonaryVein'] }),
		rca: path([P(10, 4), P(-40, 22), P(-104, 30), P(-110, 80)]),
		lca: path([P(26, 4), P(48, 16)]),
		lad: path([P(48, 16), P(22, 70), P(14, 146)]),
		cx: path([P(48, 16), P(104, 30), P(124, 70)]),
		lab: T(600, 90, 'coronary arteries', 16, { tone: 'error' }),
		lab2: T(600, 114, 'feed the heart muscle', 15, { bold: false }),
		lead: segment(560, 100, P(100, 30)[0]!, P(100, 30)[1]!, { width: 1.5, tone: 'muted' })
	};
	if (blocked) {
		const [bx, by] = P(28, 58);
		e.clot = circle(bx!, by!, 10, { tone: 'ink', filled: true });
		e.dead = polygon(
			[P(16, 90), P(50, 104), P(66, 140), P(36, 158), P(10, 150)].flatMap(([x, y]) => [x!, y!]),
			{
				tone: 'muted',
				fill: 0.7,
				width: 2
			}
		);
		e.clotL = T(600, 230, 'clot blocks a branch', 16);
		e.clotP = segment(560, 232, bx! + 12, by!, { width: 1.5, tone: 'muted' });
		e.deadL = T(600, 330, 'muscle beyond it starves', 16, { tone: 'muted' });
		e.deadP = segment(560, 330, P(52, 128)[0]!, P(52, 128)[1]!, { width: 1.5, tone: 'muted' });
	}
	return e;
}

// ── Step 7: attack or arrest (toggle) ───────────────────────────────────────
function normalTrace() {
	const pts: number[] = [];
	for (let bx = 60; bx < 700; bx += 160) {
		pts.push(
			bx,
			180,
			bx + 10,
			172,
			bx + 20,
			180,
			bx + 34,
			180,
			bx + 38,
			186,
			bx + 44,
			110,
			bx + 50,
			196,
			bx + 56,
			180,
			bx + 76,
			180,
			bx + 90,
			166,
			bx + 104,
			180
		);
	}
	pts.push(740, 180);
	return pts;
}
function vfTrace() {
	const pts: number[] = [];
	for (let x = 60; x <= 740; x += 6) {
		const y = 180 + 26 * Math.sin(x / 9) + 14 * Math.sin(x / 4.3 + 1) + 8 * Math.sin(x / 2.1);
		pts.push(x, y);
	}
	return pts;
}
function arrest(kind: string) {
	const isArrest = kind === 'arrest';
	return {
		scene: {
			entities: {
				tr: polygon(isArrest ? vfTrace() : normalTrace(), { open: true, tone: 'error', width: 3 }),
				tl: T(
					400,
					70,
					isArrest
						? 'cardiac arrest: chaotic electrical activity, no pumping'
						: 'heart attack: rhythm often still regular',
					17
				),
				t: table(
					90,
					260,
					[
						['', 'heart attack', 'cardiac arrest'],
						['problem', 'plumbing: a blocked artery', 'electrical: rhythm collapses'],
						['person', 'usually awake, in pain', 'collapses, no normal breathing']
					],
					{ colW: [110, 260, 260], rowH: 46, size: 15, highlightCol: isArrest ? 2 : 1 }
				)
			} as Entities
		},
		metrics: {
			bp: isArrest ? 'no pulse' : 'pulse present',
			label: isArrest ? 'cardiac arrest' : 'heart attack'
		}
	};
}

// ── Step 8: CPR and the defibrillator ───────────────────────────────────────
function cpr(): Entities {
	const rows: [string, string][] = [
		['1', 'unresponsive, not breathing normally'],
		['2', 'call emergency help, send for an AED'],
		['3', 'push hard and fast, centre of the chest'],
		['4', 'AED: follow its voice; shock if advised']
	];
	const e: Entities = {
		title: T(400, 45, 'Every minute without CPR or a shock lowers the chance of survival', 16, {
			tone: 'accent'
		})
	};
	rows.forEach(([n, s], i) => {
		const y = 80 + i * 80;
		e[`b${i}`] = rect(120, y, 560, 60, {
			tone: i === 2 ? 'error' : 'muted',
			fill: i === 2 ? 0.15 : 0.08,
			width: 2
		});
		e[`n${i}`] = T(150, y + 30, n, 20, { tone: 'accent' });
		e[`s${i}`] = T(180, y + 30, s, 17, { anchor: 'start' });
		if (i < 3) e[`a${i}`] = arrow(400, y + 62, 400, y + 78, 'muted', 2);
	});
	e.r = T(400, 418, 'guidelines: about 100–120 pushes a minute', 15, { bold: false });
	return e;
}

// ── Step 9: heart failure ───────────────────────────────────────────────────
function failure(): Entities {
	return {
		lungs: rect(300, 40, 200, 60, { tone: 'blue', fill: 0.3, width: 2 }),
		lungsL: T(400, 70, 'lungs: fluid builds up', 16),
		body: rect(300, 345, 200, 60, { tone: 'muted', fill: 0.15, width: 2 }),
		bodyL: T(400, 375, 'body: ankles may swell', 16),
		rh: rect(300, 180, 92, 90, { tone: 'blue', fill: 0.3, width: 2 }),
		rhL: T(346, 225, 'right', 16),
		lh: rect(408, 195, 70, 60, { tone: 'error', fill: 0.2, width: 2, dashed: true }),
		lhL: T(443, 225, 'weak', 15),
		a1: arrow(346, 178, 346, 104, 'blue', 4),
		a2: arrow(454, 104, 454, 192, 'error', 2),
		back: arrow(470, 150, 470, 104, 'muted', 3),
		backL: T(490, 140, 'blood backs up', 15, { anchor: 'start', tone: 'muted' }),
		a3: arrow(454, 258, 454, 341, 'error', 2),
		a4: arrow(346, 341, 346, 272, 'blue', 4),
		n: T(150, 210, 'left pump weak:', 16, { tone: 'error' }),
		n2: T(150, 234, 'less blood forward,', 15, { bold: false }),
		n3: T(150, 256, 'more backs up', 15, { bold: false })
	};
}

// ── Step 10: risks ──────────────────────────────────────────────────────────
function risks(): Entities {
	return {
		t: table(
			60,
			80,
			[
				['you can change', 'you cannot change'],
				['smoking and tobacco', 'age'],
				['high blood pressure', 'family history'],
				['high LDL cholesterol', ''],
				['diabetes, poorly controlled', ''],
				['little exercise, excess weight', ''],
				['a lot of salt', '']
			],
			{ colW: [360, 320], rowH: 44, size: 16, highlightCol: 0 }
		)
	};
}

const lesson: LessonInput = {
	id: 'circulation-disorders',
	title: 'Blood pressure, heart attacks and cardiac arrest',
	summary:
		'Why high blood pressure is called a silent killer, how fatty plaques narrow arteries and cause angina and heart attacks, why a cardiac arrest is a different emergency, and what heart failure really means.',
	level: 'intermediate',
	minutes: 11,
	version: 1,
	requires: ['heart-in-detail'],
	metrics: [
		{ key: 'bp', label: 'Reading' },
		{ key: 'label', label: 'What it means' }
	],
	goals: [
		{
			text: 'Classify blood-pressure readings under NCERT/WHO and the 2017 AHA guideline',
			step: 2
		},
		{ text: 'Explain why hypertension is called a silent killer', step: 3 },
		{ text: 'Describe atherosclerosis and how it causes angina', step: 5 },
		{ text: 'Tell a heart attack from a cardiac arrest', step: 7 },
		{ text: 'Explain what CPR and a defibrillator do', step: 8 },
		{ text: 'Explain what heart failure means', step: 9 }
	],
	steps: [
		{
			short: 'Silent killer?',
			chapter: 'problem',
			title: 'Why is high blood pressure called a “silent killer”?',
			body: [
				'At a routine check-up, the machine reads 150/95. The person feels completely well: no headache, no pain, nothing.',
				'Doctors still take that number seriously. How can something you cannot feel be one of the leading causes of death worldwide?'
			],
			changes: ['+ a blood-pressure reading', '+ a person who feels fine'],
			metrics: { bp: '150/95 mmHg', label: '?' },
			scene: {
				entities: {
					p: panel(250, 110, 300, ['150/95 mmHg'], {
						size: 30,
						lineH: 70,
						title: 'BLOOD PRESSURE'
					}),
					f: T(400, 260, '“But I feel fine.”', 20),
					q: T(400, 330, 'Why does it matter?', 20, { tone: 'unknown' })
				}
			}
		},
		{
			short: 'Where is the line?',
			chapter: 'explore',
			title: 'Where “high” begins depends on the guideline',
			body: [
				'The top number is the pressure as the ventricles squeeze (<b>systolic</b>); the bottom one, between beats (<b>diastolic</b>). Drag the sliders. <b>Hypertension</b> means repeated readings above a line.',
				'NCERT and WHO guidance draw that line at <b>140/90 mmHg</b>. The 2017 American guideline (ACC/AHA) starts earlier, at 130/80, so that people make changes sooner. Both agree that the higher the pressure, the higher the risk.'
			],
			callout: {
				kind: 'tip',
				text: 'One high reading is not a diagnosis. Pressure rises with stress, exercise or even the clinic visit, so doctors repeat it on different days.'
			},
			changes: [
				'− the opening card',
				'+ two bars: squeeze and rest pressure',
				'+ sliders: systolic and diastolic'
			],
			metrics: categories(150, 95).metrics,
			interact: {
				kind: 'slider',
				controls: [
					{ key: 'sys', label: 'Systolic (mmHg)', min: 90, max: 190, step: 1, value: 150 },
					{ key: 'dia', label: 'Diastolic (mmHg)', min: 50, max: 120, step: 1, value: 95 }
				]
			},
			scene: categories(150, 95).scene,
			live: (v) => categories(Number(v.sys) || 150, Number(v.dia) || 95)
		},
		{
			short: 'Why silent',
			chapter: 'insight',
			title: 'The damage builds for years without pain',
			body: [
				'High pressure itself causes no pain, so years of it go unnoticed. Meanwhile the left ventricle works harder and its wall thickens, and the artery walls are strained and damaged.',
				'The first sign may be a <b>stroke</b>, a heart attack or kidney damage. That is why it is “silent”, and why a one-minute pressure check matters.'
			],
			changes: [
				'− bars',
				'+ the body, with heart, brain and kidneys highlighted',
				'+ card: what years of pressure do'
			],
			metrics: { bp: 'repeatedly ≥ 140/90', label: 'hypertension' },
			scene: { entities: silent() }
		},
		{
			short: 'Plaques',
			chapter: 'explore',
			title: 'Plaques narrow the arteries',
			body: [
				'Drag the slider. In <b>atherosclerosis</b>, deposits of fat, cholesterol, calcium and fibrous tissue build up inside the artery wall as a <b>plaque</b>. Over years the opening narrows and the wall stiffens.',
				'Narrowing grows faster than it looks: halve the width of the opening and only a quarter of its area is left. High blood pressure, smoking and high LDL cholesterol all speed plaques up.'
			],
			changes: ['− body', '+ an artery in cross-section', '+ slider: how much it is narrowed'],
			metrics: plaque(0).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 'n', label: 'Narrowing (%)', min: 0, max: 90, step: 5, value: 0 }]
			},
			scene: plaque(0).scene,
			live: (v) => plaque(Number(v.n) || 0)
		},
		{
			short: 'Angina',
			chapter: 'explore',
			title: 'The heart feeds itself through coronary arteries',
			body: [
				'Most of the heart muscle does not take its oxygen from the blood inside its chambers. It is fed by the <b>coronary arteries</b>, which branch from the base of the aorta over its surface. Plaques here cause <b>coronary artery disease</b>.',
				'At rest a narrowed artery may still deliver enough. During effort the muscle needs more, cannot get it, and hurts: a squeezing chest pain called <b>angina</b> (angina pectoris), which usually eases with rest.'
			],
			changes: ['− cross-section', '+ the heart with its coronary arteries'],
			metrics: { bp: '?', label: 'angina: short of oxygen' },
			scene: { entities: coronary(false) }
		},
		{
			short: 'Heart attack',
			chapter: 'explore',
			title: 'A heart attack: a coronary artery blocks',
			body: [
				'Most heart attacks begin when a plaque cracks and a blood clot forms on it, blocking the artery. The heart muscle beyond the block gets no oxygen and starts to die within minutes to hours. This is a <b>heart attack</b>, or <b>myocardial infarction</b> (<i>myo</i> muscle, <i>cardi</i> heart, <i>infarct</i> dead tissue).',
				'Typical signs: pressure or pain in the chest that may spread to an arm, jaw or back, with breathlessness or sweating. Women, older people and people with diabetes more often have milder or unusual signs.'
			],
			callout: {
				kind: 'warn',
				text: 'Time is heart muscle. With these signs, call emergency services at once rather than waiting to see if it passes.'
			},
			changes: ['+ a clot in a branch', '+ the starved muscle beyond it'],
			metrics: { bp: '?', label: 'heart attack' },
			scene: { entities: coronary(true) }
		},
		{
			short: 'Attack ≠ arrest',
			chapter: 'insight',
			title: 'A cardiac arrest is an electrical failure',
			body: [
				'Switch between the two. In a heart attack the person is usually awake and in pain, and the heart keeps beating. In a <b>cardiac arrest</b> the heart’s rhythm collapses, most often into <b>ventricular fibrillation</b>: the ventricles quiver chaotically and pump nothing.',
				'The person collapses, has no pulse and stops breathing normally. Without help, death follows within minutes. A heart attack can trigger an arrest, but they are different emergencies.'
			],
			changes: [
				'− heart',
				'+ a trace',
				'+ switch: heart attack or cardiac arrest',
				'+ table comparing them'
			],
			metrics: arrest('attack').metrics,
			interact: {
				kind: 'toggle',
				key: 'kind',
				label: 'Emergency',
				value: 'attack',
				options: [
					{ value: 'attack', label: 'Heart attack' },
					{ value: 'arrest', label: 'Cardiac arrest' }
				]
			},
			scene: arrest('attack').scene,
			live: (v) => arrest(String(v.kind))
		},
		{
			short: 'CPR and AED',
			chapter: 'technique',
			title: 'What CPR and a defibrillator do',
			body: [
				'<b>CPR</b> (cardiopulmonary resuscitation) does the heart’s job by hand: pressing hard on the centre of the chest squeezes the heart between breastbone and spine and pushes some blood to the brain. It buys time; it rarely restarts the heart alone.',
				'An <b>AED</b> (automated external defibrillator) reads the rhythm and, if it finds fibrillation, gives a shock. The shock stops the chaos so the SA node can take over again. AEDs talk you through each step.'
			],
			callout: {
				kind: 'tip',
				text: 'A short first-aid course teaches CPR hands-on. It is one of the most useful two hours an adult can spend.'
			},
			changes: ['− traces', '+ the four steps of helping someone in cardiac arrest'],
			metrics: { bp: 'no pulse', label: 'CPR + AED' },
			scene: { entities: cpr() }
		},
		{
			short: 'Heart failure',
			chapter: 'explore',
			title: 'Heart failure: a pump that cannot keep up',
			body: [
				'<b>Heart failure</b> does not mean the heart has stopped. It means the heart pumps too weakly for the body’s needs, often after a heart attack or years of high pressure.',
				'If the left side is weak, blood backs up into the lungs, causing breathlessness. If the right side is weak, fluid gathers in the legs and ankles. Because congestion of the lungs is a main sign, it is also called <b>congestive heart failure</b>.'
			],
			changes: [
				'− the four steps',
				'+ two pumps, the left one weak',
				'+ blood backing up into the lungs'
			],
			metrics: { bp: '?', label: 'pump too weak' },
			scene: { entities: failure() }
		},
		{
			short: 'Lowering the risk',
			chapter: 'insight',
			title: 'Most of the risk can be changed',
			body: [
				'Age and family history cannot be changed. Much of the rest can: not smoking, keeping blood pressure, cholesterol and blood sugar in range, moving regularly, eating less salt and keeping a healthy weight.',
				'These work because they slow the same process you saw: damage and plaques in the artery walls.'
			],
			changes: ['− pumps', '+ table: risks you can and cannot change'],
			metrics: { bp: 'check it', label: 'prevention' },
			scene: { entities: risks() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li><b>Hypertension</b>: repeated readings ≥ 140/90 mmHg (NCERT, WHO); the 2017 AHA guideline starts at 130/80. It is silent but damages heart, brain, kidneys.</li><li><b>Atherosclerosis</b>: plaques of fat, cholesterol, calcium and fibrous tissue narrow arteries.</li><li>Narrowed coronary arteries → <b>angina</b> on effort; a clot on a plaque → <b>heart attack</b> (myocardial infarction).</li><li><b>Cardiac arrest</b>: the rhythm collapses (often ventricular fibrillation); CPR and an AED are needed within minutes.</li><li><b>Heart failure</b>: the pump is too weak; fluid backs up.</li></ul>',
				'Exam words: hypertension, systolic, diastolic, atherosclerosis, coronary artery disease, angina pectoris, myocardial infarction, cardiac arrest, heart failure.'
			],
			callout: {
				kind: 'next',
				text: 'Next: from the heart to the kidneys. Inside the nephron, where 180 litres a day are filtered.'
			},
			changes: ['− table', '+ the heart and its coronary arteries as a revision card'],
			metrics: { bp: '120/80 typical', label: 'know your numbers' },
			scene: { entities: coronary(true) }
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'A person’s repeated readings are about 134/86 mmHg. How is that classed?',
			choices: [
				{ text: 'Hypertension under both NCERT and the 2017 AHA guideline' },
				{
					text: 'Stage 1 hypertension under the 2017 AHA guideline, but below NCERT’s 140/90 line',
					correct: true
				},
				{ text: 'Normal under every guideline' },
				{ text: 'Low blood pressure' }
			],
			explain: '134/86 is above 130/80 (AHA stage 1) but below 140/90, the NCERT and WHO line.'
		},
		{
			kind: 'choice',
			question:
				'A man suddenly collapses at a wedding. He has no pulse and is not breathing normally. What is most likely happening?',
			choices: [
				{ text: 'A cardiac arrest: his heart has stopped pumping', correct: true },
				{ text: 'Angina' },
				{ text: 'High blood pressure' },
				{ text: 'Heart failure building up over years' }
			],
			explain:
				'Collapse with no pulse and no normal breathing is cardiac arrest; it needs CPR and an AED at once.'
		},
		{
			kind: 'choice',
			question:
				'Climbing stairs gives a woman a squeezing chest pain that eases when she rests. What is the most likely cause?',
			choices: [
				{ text: 'A leaking heart valve' },
				{ text: 'Air in the pleura' },
				{
					text: 'Narrowed coronary arteries that cannot supply enough oxygen during effort',
					correct: true
				},
				{ text: 'Too many red blood cells' }
			],
			explain:
				'That is angina: during effort the heart muscle needs more oxygen than narrowed coronary arteries can deliver.'
		},
		{
			kind: 'choice',
			question: 'What does “heart failure” mean?',
			choices: [
				{ text: 'The heart has stopped beating' },
				{ text: 'A coronary artery is suddenly blocked' },
				{ text: 'The heart valves have fallen off' },
				{ text: 'The heart pumps too weakly to meet the body’s needs', correct: true }
			],
			explain:
				'In heart failure the heart still beats, but not strongly enough; blood and fluid back up into the lungs or legs.'
		}
	]
};

export default lesson;
