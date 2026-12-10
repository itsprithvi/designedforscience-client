import type { Entity, Tone } from '@dfs/engine';
import { bodyOutline, bodyOrganAt } from '@dfs/kit-bio-2d';
import { circle, panel, polygon, rect, segment, table, text } from '@dfs/kit-math-2d';
import type { CaseStudyInput } from '../schema';

/*
 * Case: altitude-sickness (curriculum/zoology/cases/README.md, row 2).
 * Uses gas-exchange-and-transport (partial pressure, 21 % of 760 mmHg ≈ 159,
 * alveolar pO₂ about 104, the S-shaped dissociation curve with ~97 % loaded at
 * 100 mmHg, receptors in the aorta and carotid arteries that respond to low
 * O₂ at high altitude) and blood-in-detail (red cells made in the red bone
 * marrow, 5–5.5 million per mm³, about 120 days).
 *
 * Numbers (python3):
 * - Pressure from the standard atmosphere, p = 760 × (1 − 2.25577e-5 h)^5.25588
 *   mmHg (real pressure varies a little with weather). Leh, about 3,500 m:
 *   493 mmHg (0.65 atm). Air pO₂: 0.21 × 760 = 159.6 ≈ 160; 0.21 × 493 =
 *   103.6 ≈ 104 mmHg; 1 − 493/760 = 0.351: about 35 % less. Delhi, about
 *   200 m: 742 mmHg, pO₂ 156.
 * - Alveolar pO₂ in a newcomer at 3,500 m, alveolar gas equation
 *   0.21 × (493 − 47) − pCO₂/0.8 with pCO₂ 32–36: about 49–54; after some
 *   days of faster breathing (pCO₂ ~28) about 59. Written "roughly 50–60".
 * - Loading on the lesson's own curve model, s = p^2.7 / (p^2.7 + 26.8^2.7):
 *   100 → 97 %, 55 → 87 %, 50 → 84 %, 60 → 90 %: "roughly 85–90 %". Visitors'
 *   pulse-oximeter readings at this height are commonly around 90 %.
 * - EPO (erythropoietin) from the kidneys rises within hours of arrival; new
 *   red cells reach the blood after several days; red-cell numbers build
 *   over weeks (Guyton & Hall, high-altitude acclimatisation). Symptoms of
 *   acute mountain sickness usually begin 6–12 hours after arrival.
 * Built from generic shapes: the mountain, the curve, the timeline.
 */

type Entities = Record<string, Entity>;
const T = (x: number, y: number, s: string, size = 16, o: Record<string, unknown> = {}) =>
	text(x, y, s, { size, ...o });
const arrow = (x1: number, y1: number, x2: number, y2: number, tone: Tone = 'ink', width = 3) =>
	segment(x1, y1, x2, y2, { arrow: 'end', width, tone });

const pAt = (h: number) => 760 * (1 - 2.25577e-5 * h) ** 5.25588;
const r0 = (v: number) => Math.round(v);

// ── The mountain: sea level at y 400, the 6,000 m peak at y 100 ─────────────
const MY = (h: number) => 400 - h * 0.05;
const MX = (h: number) => 60 + h * 0.04; // on the left slope
function mountain(h: number | null, lehLabel = true): Entities {
	const e: Entities = {
		mtn: polygon([40, 400, 300, MY(6000), 560, 400], { tone: 'muted', fill: 0.25, width: 2 }),
		snow: polygon([260, MY(5200), 300, MY(6000), 340, MY(5200)], {
			tone: 'blue',
			fill: 0.08,
			width: 1.5
		}),
		leh: circle(MX(3500), MY(3500), 8, { tone: 'accent', filled: true }),
		plain: circle(MX(200), MY(200), 8, { tone: 'blue', filled: true }),
		plainL: T(MX(200) + 18, MY(200) - 18, 'Delhi, about 200 m', 15, {
			anchor: 'start',
			tone: 'blue'
		})
	};
	if (lehLabel)
		e.lehL = T(MX(3500) - 16, MY(3500), 'Leh, about 3,500 m', 16, {
			anchor: 'end',
			tone: 'accent'
		});
	if (h !== null) e.you = circle(MX(h), MY(h), 11, { tone: 'error', filled: true });
	return e;
}

// ── Step 3: climb the slider ────────────────────────────────────────────────
function climb(h: number) {
	const p = pAt(h);
	const po2 = 0.21 * p;
	const less = r0((1 - p / 760) * 100);
	return {
		scene: {
			entities: {
				...mountain(h, false),
				hL: T(MX(h) - 18, MY(h) - 2, `${h} m`, 16, { anchor: 'end', tone: 'error' }),
				work: panel(
					560,
					60,
					220,
					[
						`height: ${h} m`,
						`air pressure: ${r0(p)} mmHg`,
						`$0.21 \\times ${r0(p)} = ${r0(po2)}$ mmHg`,
						`${less} % less than sea level`
					],
					{ title: 'Oxygen in the air', size: 15, lineH: 32, highlight: 2 }
				)
			} as Entities
		},
		metrics: { air: `${r0(po2)} mmHg`, hb: '?', rbc: '?' }
	};
}

// ── Step 4: the S-shaped curve ──────────────────────────────────────────────
const sat = (p: number) => (p <= 0 ? 0 : p ** 2.7 / (p ** 2.7 + 26.8 ** 2.7));
const CX = (p: number) => 80 + p * 4;
const CY = (s: number) => 370 - s * 280;
function curve(): Entities {
	const pts: number[] = [];
	for (let p = 0; p <= 100; p += 2.5) pts.push(CX(p), CY(sat(p)));
	const mark = (id: string, p: number, tone: Tone) => ({
		[`${id}v`]: segment(CX(p), 370, CX(p), CY(sat(p)), { width: 2, tone, dashed: true }),
		[`${id}h`]: segment(80, CY(sat(p)), CX(p), CY(sat(p)), { width: 2, tone, dashed: true }),
		[`${id}d`]: circle(CX(p), CY(sat(p)), 8, { tone, filled: true })
	});
	return {
		ax: segment(80, 370, 490, 370, { width: 2, tone: 'muted' }),
		ay: segment(80, 370, 80, 80, { width: 2, tone: 'muted' }),
		axL: T(285, 418, 'pO₂ in the alveoli (mmHg)', 15, { bold: false }),
		ayL: T(80, 60, '% of haemoglobin carrying O₂', 15, { bold: false, anchor: 'start' }),
		x0: T(80, 390, '0', 14, { bold: false }),
		x55: T(CX(55), 390, '55', 14, { bold: false }),
		x100: T(CX(100), 390, '100', 14, { bold: false }),
		y100: T(62, CY(1), '100', 14, { bold: false, anchor: 'end' }),
		y50: T(62, CY(0.5), '50', 14, { bold: false, anchor: 'end' }),
		curve: polygon(pts, { open: true, tone: 'error', width: 4 }),
		...mark('s', 100, 'blue'),
		...mark('l', 55, 'accent'),
		work: panel(
			520,
			90,
			260,
			[
				'sea level: about 100 mmHg',
				'→ about 97 % loaded',
				'Leh: roughly 50–60 mmHg',
				'→ roughly 85–90 % loaded'
			],
			{ title: 'Haemoglobin', size: 15, lineH: 32, highlight: 3 }
		),
		note: T(650, 290, 'pO₂ down by about half,', 15, { bold: false }),
		note2: T(650, 312, 'loading down only about a tenth', 15, { bold: false })
	};
}

// ── Step 5: breathe faster, make more red cells ─────────────────────────────
function responses(): Entities {
	const b = bodyOutline(250, 225, {
		show: ['body', 'lungs', 'heart', 'kidneys'],
		highlight: ['lungs', 'kidneys'],
		labels: ['lungs', 'kidneys']
	});
	const [kx, ky] = bodyOrganAt(b, 'kidneys');
	return {
		b,
		k: arrow(kx + 40, ky, 422, ky, 'unknown', 3),
		kL: T(430, ky - 18, 'low oxygen: kidneys release EPO', 16, {
			anchor: 'start',
			tone: 'unknown'
		}),
		kN: T(430, ky + 8, 'a hormone carried in the blood', 15, { anchor: 'start', bold: false }),
		m: arrow(560, ky + 30, 560, ky + 80, 'unknown', 3),
		mL: T(560, ky + 104, 'red bone marrow makes more red cells', 16, { tone: 'error' }),
		c1: circle(500, ky + 140, 12, { tone: 'error', filled: true }),
		c2: circle(540, ky + 140, 12, { tone: 'error', filled: true }),
		c3: circle(580, ky + 140, 12, { tone: 'error', filled: true }),
		c4: circle(620, ky + 140, 12, { tone: 'error', filled: true }),
		br: T(430, 80, 'carotid and aortic sensors: breathe', 16, { anchor: 'start', tone: 'blue' }),
		br2: T(430, 104, 'faster and deeper, heart beats faster', 16, { anchor: 'start', tone: 'blue' })
	};
}

// ── Step 6: the timeline ────────────────────────────────────────────────────
const STAGES: [string, string, Tone][] = [
	['minutes', 'breathe faster', 'blue'],
	['hours', 'EPO rises', 'unknown'],
	['days', 'new red cells appear', 'error'],
	['weeks', 'more red cells', 'error']
];
function timeline(): Entities {
	const e: Entities = {
		line: segment(60, 150, 750, 150, { width: 3, tone: 'muted', arrow: 'end' })
	};
	STAGES.forEach(([when, what, tone], i) => {
		const x = 130 + i * 180;
		e[`d${i}`] = circle(x, 150, 10, { tone, filled: true });
		e[`w${i}`] = T(x, 115, when, 17, { tone });
		e[`t${i}`] = T(x, 190, what, 15, { bold: false, w: 170 });
	});
	e.sick = rect(60, 250, 380, 46, { tone: 'given', fill: 0.2, width: 1.5 });
	e.sickL = T(250, 273, 'risk of altitude sickness: first days', 16, { tone: 'accent' });
	e.rest = T(400, 360, 'Rest for the first day or two: the slow changes need time', 18, {
		tone: 'result'
	});
	return e;
}

// ── Step 7: when to get help ────────────────────────────────────────────────
function help(): Entities {
	return {
		t: table(
			60,
			60,
			[
				['Common at first', 'Danger signs: get medical help now'],
				['headache', 'breathless even at rest'],
				['tiredness, poor sleep', 'cough, frothy spit, tight chest'],
				['less hungry, mild nausea', 'confusion, stumbling, very drowsy']
			],
			{ colW: [300, 380], rowH: 52, header: true, size: 16, highlightCol: 1, tone: 'error' }
		),
		n1: T(400, 330, 'Mild symptoms that get worse, not better, also need a doctor', 17, {
			tone: 'error'
		}),
		n2: T(400, 370, 'Fluid in the lungs or brain at altitude can kill within hours', 16, {
			bold: false
		})
	};
}

function recap(): Entities {
	return {
		...mountain(3500),
		rules: panel(
			560,
			60,
			220,
			[
				'air: 21 % oxygen everywhere',
				'Leh: pO₂ about 104 mmHg',
				'S-curve: loading falls less',
				'EPO → more red cells',
				'needs days to weeks'
			],
			{ title: 'Rules', size: 15, lineH: 32 }
		)
	};
}

const study: CaseStudyInput = {
	category: 'travel',
	uses: ['gas-exchange-and-transport', 'blood-in-detail'],
	lesson: {
		id: 'altitude-sickness',
		title: 'Why altitude sickness happens in Leh',
		summary:
			'Fly from Delhi to Leh and a flight of stairs leaves you gasping. Follow the oxygen from thin air to haemoglobin, and see why the body needs days to catch up.',
		level: 'intermediate',
		minutes: 6,
		version: 1,
		requires: [],
		metrics: [
			{ key: 'air', label: 'Oxygen in the air' },
			{ key: 'hb', label: 'Haemoglobin loaded' },
			{ key: 'rbc', label: 'Red cells' }
		],
		steps: [
			{
				short: 'Landing in Leh',
				chapter: 'problem',
				title: 'Why are visitors told to rest in Leh?',
				body: [
					'A flight from Delhi lands in Leh, in Ladakh, about 3,500 m up, in a little over an hour. Visitors are told to rest for the first day or two. Some still get a pounding headache, feel sick and sleep badly.',
					'The air in Leh is still about 21 % oxygen, as it is in Delhi. <b>So how much less oxygen do you really get, and how does the body catch up?</b>'
				],
				changes: ['+ a mountain with Delhi and Leh', '+ the question'],
				metrics: { air: '?', hb: '?', rbc: '?' },
				scene: {
					entities: {
						...mountain(null),
						info: panel(
							560,
							60,
							220,
							['air: 21 % oxygen', 'height: about 3,500 m', 'oxygen per breath: ?'],
							{ title: 'Leh', size: 15, lineH: 32, highlight: 2 }
						)
					}
				}
			},
			{
				short: 'Thinner air',
				chapter: 'derive',
				title: 'Same share, less push',
				body: [
					'Oxygen’s push is its <b>partial pressure</b>: its share times the total air pressure. At sea level that is $0.21 \\times 760 \\approx 160$ mmHg.',
					'In Leh the air pressure is only about 493 mmHg (0.65 atm; it varies a little with the weather). So oxygen pushes with $0.21 \\times 493 \\approx 104$ mmHg: about <b>35 % less</b> oxygen in every breath.'
				],
				callout: {
					kind: 'warn',
					text: 'Mountain air is not low in oxygen as a share. It is still 21 %. What is lower is the total pressure, so each breath holds less of every gas.'
				},
				changes: ['+ the partial-pressure working'],
				metrics: { air: '104 mmHg (sea level 160)', hb: '?', rbc: '?' },
				scene: {
					entities: {
						...mountain(3500),
						work: panel(
							560,
							60,
							220,
							[
								'sea level: 760 mmHg',
								'$0.21 \\times 760 \\approx 160$',
								'Leh: about 493 mmHg',
								'$0.21 \\times 493 \\approx 104$',
								'about 35 % less'
							],
							{ title: 'pO₂ of the air', size: 15, lineH: 32, highlight: 4 }
						)
					}
				}
			},
			{
				short: 'Climb higher',
				chapter: 'explore',
				title: 'Climb and watch the oxygen fall',
				body: [
					'Drag the slider to climb from the sea to 5,500 m. The air pressure, and with it oxygen’s partial pressure, falls steadily. (Pressures are standard estimates; the real value shifts a little with the weather.)',
					'By about 5,500 m, close to the height of Everest Base Camp, each breath holds only about half the oxygen of a breath at sea level.'
				],
				changes: ['− Leh’s working', '+ slider: height', '+ a climber on the slope'],
				metrics: climb(3500).metrics,
				interact: {
					kind: 'slider',
					controls: [{ key: 'h', label: 'Height (m)', min: 0, max: 5500, step: 100, value: 3500 }]
				},
				scene: climb(3500).scene,
				live: (v) => climb(Math.max(0, Math.min(5500, Math.round(Number(v.h) / 100) * 100)))
			},
			{
				short: 'The S-curve helps',
				chapter: 'derive',
				title: 'Haemoglobin hides part of the loss',
				body: [
					'Air in the alveoli always holds less oxygen than outside air. At sea level it is about 100 mmHg; in a newcomer to Leh it is roughly <b>50–60 mmHg</b>.',
					'The dissociation curve is flat near the top. So haemoglobin is still roughly <b>85–90 % loaded</b>, not 97 %: the pO₂ almost halved, but the oxygen carried fell by only about a tenth. Fingertip oxygen meters in Leh often read around 90 %.'
				],
				callout: {
					kind: 'concept',
					text: 'The curve is steep below about 60 mmHg. Go much higher, and every further step down in pO₂ costs a lot more oxygen.'
				},
				changes: ['− the mountain', '+ the dissociation curve', '+ sea level and Leh marked'],
				metrics: { air: '104 mmHg', hb: 'roughly 85–90 % (sea level 97 %)', rbc: '?' },
				scene: { entities: curve() }
			},
			{
				short: 'The body responds',
				chapter: 'derive',
				title: 'Breathe faster now, make red cells later',
				body: [
					'Sensors in the aorta and carotid arteries detect the low oxygen. Within minutes you breathe faster and deeper, and your heart beats faster, so more blood passes the lungs each minute.',
					'The kidneys sense it too and release a hormone, <b>erythropoietin (EPO)</b>. EPO tells the <b>red bone marrow</b> to make more red cells, so each litre of blood can carry more oxygen.'
				],
				changes: ['− the curve', '+ a body with lungs and kidneys', '+ EPO and new red cells'],
				metrics: { air: '104 mmHg', hb: 'roughly 85–90 %', rbc: 'rising slowly' },
				scene: { entities: responses() }
			},
			{
				short: 'It takes time',
				chapter: 'insight',
				title: 'Why the first days are the risky ones',
				body: [
					'Breathing speeds up at once, and EPO rises within hours. But a red cell takes days to make, and each lasts about 120 days, so the count climbs only over <b>weeks</b>.',
					'Symptoms of <b>acute mountain sickness</b>, headache, nausea, tiredness and poor sleep, usually begin 6–12 hours after arrival. Flying in skips the slow climb that once gave the body time.'
				],
				callout: {
					kind: 'warn',
					text: 'Being fit does not protect you. Athletes get altitude sickness too. What matters most is how fast you go up, and resting at first.'
				},
				changes: ['− the body', '+ a timeline: minutes, hours, days, weeks'],
				metrics: { air: '104 mmHg', hb: 'roughly 85–90 %', rbc: 'climbs over weeks' },
				scene: { entities: timeline() }
			},
			{
				short: 'When to get help',
				chapter: 'insight',
				title: 'When it is more than a headache',
				body: [
					'Mild symptoms often settle in a day or two as the body adjusts. Rarely, fluid builds up in the lungs or the brain. That is life-threatening and can worsen within hours.',
					'See a doctor at once for <b>breathlessness at rest</b>, a wet cough, confusion, stumbling or great drowsiness, and also for mild symptoms that keep getting worse. Doctors treat serious cases with oxygen and by bringing the person down to a lower height.'
				],
				changes: ['− the timeline', '+ common symptoms and danger signs'],
				metrics: { air: '104 mmHg', hb: 'roughly 85–90 %', rbc: 'climbs over weeks' },
				scene: { entities: help() }
			},
			{
				short: 'Recap',
				chapter: 'recap',
				title: 'Recap',
				body: [
					'<ul class="takeaways"><li>Air is 21 % oxygen everywhere, but in Leh the pressure is about 0.65 atm, so oxygen’s partial pressure is about 104 mmHg instead of 160: about 35 % less.</li><li>The flat top of the S-shaped curve keeps haemoglobin roughly 85–90 % loaded.</li><li>The body breathes faster at once; the kidneys release <b>EPO</b>, and the bone marrow makes more red cells over weeks.</li><li>The first days are the risky ones: rest, go up slowly, and get help for danger signs.</li><li>Zoology used: gas exchange and transport; blood in detail.</li></ul>'
				],
				changes: ['− the symptoms', '+ the mountain and the rules'],
				metrics: { air: '104 mmHg', hb: 'roughly 85–90 %', rbc: 'climbs over weeks' },
				scene: { entities: recap() }
			}
		],
		quiz: [
			{
				kind: 'choice',
				question: 'What percentage of the air in Leh is oxygen?',
				choices: [
					{ text: 'About 14 %, because the air is thin' },
					{ text: 'About 21 %, the same as at sea level', correct: true },
					{ text: 'Almost none: high air is mostly nitrogen' }
				],
				explain:
					'The share stays about 21 %; it is the total pressure, and so oxygen’s partial pressure, that falls.'
			},
			{
				kind: 'number',
				question:
					'At a pass where the air pressure is about 400 mmHg, what is oxygen’s partial pressure in the air, in mmHg? (Oxygen is 21 % of air.)',
				answer: 84,
				tolerance: 2,
				unit: 'mmHg',
				explain: 'Partial pressure is share × total pressure: 0.21 × 400 = 84 mmHg.'
			},
			{
				kind: 'choice',
				question:
					'A trekker spends three weeks in Ladakh. Which change has had time to build up by the end?',
				choices: [
					{ text: 'The air around her now holds more oxygen' },
					{ text: 'Her lungs have grown a new lobe' },
					{ text: 'Each of her red cells now lasts far longer than 120 days' },
					{ text: 'She has more red cells, made in response to EPO', correct: true }
				],
				explain:
					'Low oxygen makes the kidneys release EPO, and over weeks the bone marrow raises the red-cell count.'
			}
		]
	}
};

export default study;
