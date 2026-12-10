import type { Entity } from '@dfs/engine';
import { lungs } from '@dfs/kit-bio-2d';
import { chart, panel, polygon, rect, segment, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Course map: curriculum/zoology/README.md, module 06, `respiratory-system`.
 * NCERT (Class 11, Breathing and Exchange of Gases): conducting part from
 * the nostrils to the terminal bronchioles (warms, humidifies, filters);
 * exchange part = alveoli and their ducts. Lungs in a double-layered
 * pleura with pleural fluid; the thoracic chamber is air-tight.
 * Inspiration: diaphragm contracts (increases the vertical size of the
 * chest), external intercostal muscles lift ribs and sternum (front–back
 * size); intra-pulmonary pressure falls below atmospheric. Quiet
 * expiration: muscles relax, chest and lungs recoil. Extra abdominal and
 * internal intercostal muscles strengthen forced breathing.
 * Volumes (NCERT): tidal about 500 mL (6000–8000 mL a minute at 12–16
 * breaths a minute); IRV 2500–3000 mL; ERV 1000–1100 mL; RV 1100–1200 mL.
 * Capacities: IC = TV + IRV; EC = TV + ERV; FRC = ERV + RV; VC = ERV + TV +
 * IRV (here 4000–4600 mL); TLC = VC + RV (5100–5800 mL). A spirometer
 * cannot measure RV (so neither FRC nor TLC).
 * Hiccup: an involuntary contraction of the diaphragm, followed a split
 * second later by closure of the glottis, which makes the sound.
 * The spirometer trace uses TV 500, IRV 3000, ERV 1100, RV 1200 mL.
 * Built here from generic shapes: the pleura picture, the glottis, the
 * spirometer trace and the minute-ventilation bars.
 */

type Entities = Record<string, Entity>;
const T = (x: number, y: number, s: string, size = 16, o: Record<string, unknown> = {}) =>
	text(x, y, s, { size, ...o });
function ellipse(cx: number, cy: number, rx: number, ry: number, n = 40) {
	const pts: number[] = [];
	for (let i = 0; i < n; i++) {
		const a = (i / n) * Math.PI * 2;
		pts.push(cx + rx * Math.cos(a), cy + ry * Math.sin(a));
	}
	return pts;
}

// ── Step 3: the pleura ──────────────────────────────────────────────────────
function pleura(): Entities {
	const lead = (y: number, px: number, py: number) =>
		segment(505, y, px, py, { width: 1.5, tone: 'muted' });
	return {
		wall: polygon(ellipse(300, 230, 140, 180), { tone: 'muted', fill: 0.08, width: 7 }),
		outer: polygon(ellipse(300, 230, 124, 164), { tone: 'blue', fill: 0.18, width: 2 }),
		lung: polygon(ellipse(300, 230, 110, 150), { tone: 'error', fill: 0.22, width: 2.5 }),
		wallL: T(515, 74, 'chest wall: ribs and muscles', 15, { anchor: 'start' }),
		wallP: lead(74, 370, 74),
		outerL: T(515, 148, 'outer pleura', 15, { anchor: 'start', tone: 'blue' }),
		outerP: lead(148, 407, 148),
		fluidL: T(515, 208, 'pleural fluid (thin film)', 15, { anchor: 'start', tone: 'blue' }),
		fluidP: lead(208, 416, 208),
		innerL: T(515, 269, 'inner pleura, on the lung', 15, { anchor: 'start' }),
		innerP: lead(269, 406, 269),
		lungL: T(515, 340, 'lung', 15, { anchor: 'start', tone: 'error' }),
		lungP: lead(340, 360, 320),
		note: T(300, 430, 'one lung, simplified', 14, { bold: false, tone: 'muted' })
	};
}

// ── Step 4: breathing in and out (toggle) ───────────────────────────────────
function inOut(phase: string) {
	const inn = phase === 'in';
	return {
		scene: {
			entities: {
				l: lungs(330, 225, {
					s: 0.95,
					breath: inn ? 1 : 0,
					air: inn ? 'in' : 'out',
					labels: ['diaphragm', 'ribs'],
					highlight: ['diaphragm', 'intercostal', 'ribs']
				}),
				p: panel(
					570,
					110,
					210,
					inn
						? [
								'diaphragm contracts,',
								'flattens',
								'rib muscles lift ribs',
								'chest volume ↑',
								'pressure ↓ → air in'
							]
						: [
								'muscles relax',
								'lungs recoil like',
								'a stretched balloon',
								'chest volume ↓',
								'pressure ↑ → air out'
							],
					{ size: 15, lineH: 32, title: inn ? 'BREATHING IN' : 'BREATHING OUT (AT REST)' }
				)
			} as Entities
		},
		metrics: { phase: inn ? 'inspiration (active)' : 'expiration (passive at rest)' }
	};
}

// ── Step 5: the hiccup ──────────────────────────────────────────────────────
function hiccup(): Entities {
	return {
		l: lungs(320, 225, {
			s: 0.9,
			breath: 0.6,
			air: 'in',
			highlight: ['diaphragm'],
			labels: ['diaphragm']
		}),
		p: panel(
			545,
			80,
			235,
			[
				'1. diaphragm jerks down',
				'2. air starts to rush in',
				'3. glottis snaps shut',
				'4. air stops: “hic”'
			],
			{ size: 16, lineH: 36, title: 'A HICCUP, IN A SPLIT SECOND', highlight: 2 }
		),
		gl1: segment(600, 330, 645, 352, { width: 5, tone: 'accent' }),
		gl2: segment(700, 330, 655, 352, { width: 5, tone: 'accent' }),
		glT: segment(600, 330, 600, 300, { width: 3, tone: 'muted' }),
		glT2: segment(700, 330, 700, 300, { width: 3, tone: 'muted' }),
		glL: T(650, 390, 'glottis (vocal cords) closed', 15, { tone: 'accent' })
	};
}

// ── Steps 6–8: the spirometer ───────────────────────────────────────────────
const VY = (v: number) => 400 - v * 0.056;
function trace(stage: number) {
	const pts: number[] = [];
	const tidal = (x0: number, x1: number, n: number) => {
		for (let i = 0; i <= 24 * n; i++) {
			const f = i / (24 * n);
			const v = 2300 + 250 * (1 - Math.cos(2 * Math.PI * n * f));
			pts.push(x0 + (x1 - x0) * f, VY(v));
		}
	};
	if (stage === 0) {
		tidal(60, 400, 8);
		return pts;
	}
	tidal(60, 190, 3);
	const ramp = (x0: number, x1: number, v0: number, v1: number) => {
		for (let i = 1; i <= 12; i++) {
			const f = i / 12;
			pts.push(x0 + (x1 - x0) * f, VY(v0 + (v1 - v0) * (0.5 - 0.5 * Math.cos(Math.PI * f))));
		}
	};
	ramp(190, 225, 2300, 5800);
	ramp(225, 285, 5800, 1200);
	ramp(285, 315, 1200, 2300);
	const start = pts.length;
	tidal(315, 400, 2);
	pts.splice(start, 2);
	return pts;
}
function spiro(stage: number): Entities {
	const bracket = (x: number, v0: number, v1: number, tone: string) =>
		segment(x, VY(v0), x, VY(v1), { arrow: 'both', width: 2.5, tone: tone as never });
	const e: Entities = {
		ax: segment(60, 400, 400, 400, { width: 2, tone: 'muted' }),
		ay: segment(60, 400, 60, 60, { width: 2, tone: 'muted' }),
		ayL: T(60, 42, 'air in the lungs', 15, { bold: false, anchor: 'start' }),
		axL: T(230, 422, 'time →', 15, { bold: false }),
		tr: polygon(trace(stage), { open: true, tone: 'blue', width: 3 }),
		rv: rect(62, VY(1200), 338, VY(0) - VY(1200) - 2, { tone: 'muted', fill: 0.12, width: 0 }),
		rvL: T(230, 370, 'residual volume: never breathed out', 14, { tone: 'muted' })
	};
	if (stage === 0) {
		e.tv = bracket(420, 2300, 2800, 'blue');
		e.tvL = T(440, 257, 'tidal volume: about 500 mL', 16, { anchor: 'start', tone: 'blue' });
		e.tvN = T(440, 300, 'each quiet breath, 12–16 a minute', 15, { anchor: 'start', bold: false });
	}
	if (stage === 1) {
		e.irv = bracket(420, 2800, 5800, 'result');
		e.irvL = T(440, 150, 'inspiratory reserve volume', 15, { anchor: 'start', tone: 'result' });
		e.irvN = T(440, 172, 'extra in: 2500–3000 mL', 15, { anchor: 'start', bold: false });
		e.tv = bracket(420, 2300, 2800, 'blue');
		e.tvL = T(440, 257, 'tidal volume: about 500 mL', 15, { anchor: 'start', tone: 'blue' });
		e.erv = bracket(420, 1200, 2300, 'accent');
		e.ervL = T(440, 296, 'expiratory reserve volume', 15, { anchor: 'start', tone: 'accent' });
		e.ervN = T(440, 318, 'extra out: 1000–1100 mL', 15, { anchor: 'start', bold: false });
		e.rvB = segment(420, VY(0), 420, VY(1200), {
			arrow: 'both',
			width: 2.5,
			dashed: true,
			tone: 'muted'
		});
		e.rvN = T(440, 372, 'residual: 1100–1200 mL', 15, { anchor: 'start', tone: 'muted' });
	}
	if (stage === 2) {
		e.vc = bracket(420, 1200, 5800, 'result');
		e.vcT = T(420, 350, 'VC', 15, { tone: 'result' });
		e.tlc = bracket(450, 0, 5800, 'unknown');
		e.tlcT = T(450, 418, 'TLC', 15, { tone: 'unknown' });
		e.frc = bracket(490, 0, 2300, 'accent');
		e.frcT = T(490, 418, 'FRC', 15, { tone: 'accent' });
		e.p = panel(
			520,
			70,
			260,
			[
				'VC = IRV + TV + ERV',
				'≈ 4000–4600 mL',
				'TLC = VC + RV',
				'≈ 5100–5800 mL',
				'FRC = ERV + RV',
				'≈ 2100–2300 mL'
			],
			{ size: 16, lineH: 32, title: 'CAPACITIES: SUMS OF VOLUMES', highlight: 1 }
		);
	}
	return e;
}

// ── Step 9: air per minute (sliders) ────────────────────────────────────────
function perMinute(rate: number, tidal: number) {
	const r = Math.max(10, Math.min(40, Math.round(rate)));
	const tv = Math.max(400, Math.min(3000, Math.round(tidal / 100) * 100));
	const lpm = (r * tv) / 1000;
	return {
		scene: {
			entities: {
				c: chart(110, 90, 300, 280, ['at rest', 'you now'], [[6, lpm]], {
					max: 120,
					ticks: 20,
					values: true,
					catTones: ['muted', 'blue'],
					yLabel: 'litres of air a minute'
				}),
				p: panel(
					470,
					120,
					300,
					[
						`${r} breaths × ${tv} mL`,
						`= ${lpm.toFixed(1)} L a minute`,
						'at rest: 12 × 500 mL = 6 L'
					],
					{
						size: 17,
						lineH: 36,
						highlight: 1
					}
				)
			} as Entities
		},
		metrics: { phase: `${lpm.toFixed(1)} L of air a minute` }
	};
}

const lesson: LessonInput = {
	id: 'respiratory-system',
	title: 'Breathing mechanics and lung volumes',
	summary:
		'Start from a hiccup. Follow the airway, see how the pleura and the breathing muscles make the lungs fill, and learn to read a spirometer trace: tidal volume, reserves, residual volume and vital capacity.',
	level: 'intermediate',
	minutes: 10,
	version: 1,
	requires: ['lungs-and-breathing'],
	metrics: [
		{ key: 'phase', label: 'Breathing' },
		{ key: 'tv', label: 'Tidal volume' }
	],
	goals: [
		{ text: 'Tell apart the conducting and the exchange parts of the airway', step: 2 },
		{ text: 'Explain the role of the pleura and the air-tight chest', step: 3 },
		{ text: 'Describe inspiration and expiration as changes in volume and pressure', step: 4 },
		{ text: 'Explain what happens in a hiccup', step: 5 },
		{
			text: 'Read tidal volume, the reserve volumes, residual volume and the capacities from a spirometer trace',
			step: 8
		}
	],
	steps: [
		{
			short: 'Hiccups',
			chapter: 'problem',
			title: 'What is a hiccup?',
			body: [
				'Everyone gets them: a sudden jerk in the chest and a “hic” you cannot hold back, again and again. You did not decide to breathe in, yet something did.',
				'To understand a hiccup, you need to know which muscles do your breathing, and what normally keeps them in rhythm.'
			],
			changes: ['+ the chest, diaphragm marked'],
			metrics: { phase: '?', tv: '?' },
			scene: {
				entities: {
					l: lungs(380, 225, { breath: 0.3, highlight: ['diaphragm'], labels: ['diaphragm'] }),
					q: T(700, 225, '“hic”?', 30, { tone: 'unknown' })
				}
			}
		},
		{
			short: 'Two parts',
			chapter: 'explore',
			title: 'A delivery system and an exchange surface',
			body: [
				'Air enters through the nostrils, passes the pharynx and the <b>larynx</b> (voice box), then the <b>trachea</b>, held open by C-shaped rings of cartilage. It branches into two bronchi, then into narrower and narrower <b>bronchioles</b>.',
				'Everything up to the last bronchioles is the <b>conducting part</b>: it warms, moistens and cleans the air but exchanges no gas. Only the <b>alveoli</b> at the ends form the <b>exchange part</b>. While you swallow, a flap called the <b>epiglottis</b> covers the entrance to the larynx.'
			],
			callout: {
				kind: 'concept',
				text: 'Mucus in the airways traps dust and microbes, and tiny beating hairs (cilia) sweep it up to the throat, where it is swallowed.'
			},
			changes: ['~ the conducting airways highlighted', '+ their labels'],
			metrics: { phase: '?', tv: '?' },
			scene: {
				entities: {
					l: lungs(400, 225, {
						s: 0.92,
						highlight: ['trachea', 'cartilage', 'bronchi', 'bronchioles'],
						labels: ['trachea', 'cartilage', 'bronchi', 'bronchioles', 'alveoli']
					})
				}
			}
		},
		{
			short: 'Pleura',
			chapter: 'explore',
			title: 'Each lung hangs in a sealed, slippery bag',
			body: [
				'Each lung is wrapped in two thin membranes, the <b>pleura</b>. The inner one covers the lung; the outer one lines the chest wall. Between them is a thin film of <b>pleural fluid</b> that lets them slide without rubbing.',
				'The chest is <b>air-tight</b>, so when the chest wall moves out, the lung surface is pulled with it. Your lungs cannot pull air in; they are stretched open.'
			],
			callout: {
				kind: 'warn',
				text: 'If air gets between the two layers, for example through a stab wound, the seal breaks and that lung collapses. Doctors call this a pneumothorax.'
			},
			changes: ['− the airways', '+ one lung inside its two pleural layers and the chest wall'],
			metrics: { phase: '?', tv: '?' },
			scene: { entities: pleura() }
		},
		{
			short: 'In and out',
			chapter: 'explore',
			title: 'Muscles change the volume; pressure moves the air',
			body: [
				'Switch between in and out. Breathing in (<b>inspiration</b>): the <b>diaphragm</b> contracts and flattens, making the chest taller, and the <b>external intercostal muscles</b> lift the ribs and breastbone, making it deeper. Volume rises, pressure inside the lungs falls below the air outside, and air flows in.',
				'Breathing out (<b>expiration</b>) at rest needs no muscle: they relax and the stretched lungs and chest spring back. In hard breathing, abdominal and internal intercostal muscles push the air out faster.'
			],
			changes: [
				'− pleura picture',
				'+ the chest with its muscles',
				'+ switch: breathing in or out'
			],
			metrics: { ...inOut('in').metrics, tv: '?' },
			interact: {
				kind: 'toggle',
				key: 'phase',
				label: 'Breath',
				value: 'in',
				options: [
					{ value: 'in', label: 'In' },
					{ value: 'out', label: 'Out' }
				]
			},
			scene: inOut('in').scene,
			live: (v) => {
				const r = inOut(String(v.phase));
				return { scene: r.scene, metrics: { ...r.metrics, tv: '?' } };
			}
		},
		{
			short: 'So, a hiccup',
			chapter: 'insight',
			title: 'A hiccup is the diaphragm firing on its own',
			body: [
				'In a hiccup, the diaphragm gives a sudden <b>involuntary contraction</b>. Air starts to rush in, and a split second later the <b>glottis</b>, the gap between the vocal cords, snaps shut. The air stops against it with the “hic”.',
				'Triggers include a very full stomach, fizzy drinks and sudden excitement. Most hiccups stop on their own within minutes.'
			],
			callout: {
				kind: 'tip',
				text: 'Hiccups that go on for more than about two days are worth showing to a doctor, because they can be a sign of something irritating the nerves to the diaphragm.'
			},
			changes: [
				'~ the chest mid-hiccup, diaphragm highlighted',
				'+ the sequence',
				'+ the closed glottis'
			],
			metrics: { phase: 'hiccup: involuntary', tv: '?' },
			scene: { entities: hiccup() }
		},
		{
			short: 'The spirometer',
			chapter: 'technique',
			title: 'Measuring breaths: the spirometer',
			body: [
				'A <b>spirometer</b> records how much air you breathe in and out. Breathe quietly into it and the trace rises and falls gently.',
				'Each quiet breath moves about <b>500 mL</b>: the <b>tidal volume</b>. At 12–16 breaths a minute, that is about 6–8 litres of air every minute at rest.'
			],
			changes: ['− chest', '+ a spirometer trace of quiet breathing', '+ tidal volume marked'],
			metrics: { phase: 'quiet breathing', tv: 'about 500 mL' },
			scene: { entities: spiro(0) }
		},
		{
			short: 'Reserves',
			chapter: 'explore',
			title: 'Breathe in hard, then out hard',
			body: [
				'After a normal breath in, you can still force in about 2500–3000 mL more: the <b>inspiratory reserve volume</b> (IRV). After a normal breath out, you can still force out about 1000–1100 mL: the <b>expiratory reserve volume</b> (ERV).',
				'Even after the hardest breath out, about 1100–1200 mL stays in: the <b>residual volume</b> (RV). So the lungs never empty, and gas exchange goes on between breaths. A spirometer cannot measure it.'
			],
			changes: [
				'~ the trace: one deep breath in and out',
				'+ the reserve volumes',
				'+ residual volume (shaded)'
			],
			metrics: { phase: 'forced breathing', tv: 'about 500 mL' },
			scene: { entities: spiro(1) }
		},
		{
			short: 'Capacities',
			chapter: 'derive',
			title: 'Capacities are volumes added together',
			body: [
				'The biggest breath you can move, from fullest in to fullest out, is the <b>vital capacity</b>: IRV + TV + ERV, about 4000–4600 mL with NCERT’s values. Add the residual volume and you get the <b>total lung capacity</b>.',
				'Air left after a quiet breath out is the <b>functional residual capacity</b> (ERV + RV). Also asked: <b>inspiratory capacity</b> (TV + IRV) and <b>expiratory capacity</b> (TV + ERV).'
			],
			callout: {
				kind: 'insight',
				text: 'Doctors use spirometry to test for asthma and other lung diseases: narrowed airways slow down how fast you can blow the air out, even when the volume is normal.'
			},
			changes: ['− the volume labels', '+ brackets for VC, TLC and FRC', '+ card: the sums'],
			metrics: { phase: 'forced breathing', tv: 'about 500 mL' },
			scene: { entities: spiro(2) }
		},
		{
			short: 'Air per minute',
			chapter: 'explore',
			title: 'How much air you move each minute',
			body: [
				'Drag the sliders. Air moved each minute is breaths per minute times tidal volume. At rest, 12 × 500 mL is 6 litres.',
				'In exercise you breathe both faster and deeper. Deeper breaths help more, because each breath also refills the conducting airways, which exchange no gas.'
			],
			changes: ['− trace', '+ bars: air per minute', '+ sliders: breathing rate and tidal volume'],
			metrics: { ...perMinute(12, 500).metrics, tv: '500 mL' },
			interact: {
				kind: 'slider',
				controls: [
					{ key: 'rate', label: 'Breaths per minute', min: 10, max: 40, step: 1, value: 12 },
					{ key: 'tidal', label: 'Tidal volume (mL)', min: 400, max: 3000, step: 100, value: 500 }
				]
			},
			scene: perMinute(12, 500).scene,
			live: (v) => {
				const tidal = Number(v.tidal) || 500;
				const r = perMinute(Number(v.rate) || 12, tidal);
				return {
					scene: r.scene,
					metrics: { ...r.metrics, tv: `${Math.round(tidal / 100) * 100} mL` }
				};
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>Conducting part (nose to bronchioles) cleans, warms and moistens; exchange happens only in the <b>alveoli</b>.</li><li>The lungs sit in an air-tight chest inside the <b>pleura</b>, so they follow the chest wall.</li><li>Inspiration: diaphragm and external intercostals contract, volume ↑, pressure ↓, air in. Quiet expiration is recoil.</li><li>A hiccup: the diaphragm contracts on its own and the glottis snaps shut.</li><li>TV about 500 mL; IRV 2500–3000; ERV 1000–1100; RV 1100–1200 mL. <b>VC</b> = IRV + TV + ERV; <b>TLC</b> = VC + RV.</li></ul>',
				'Exam words: conducting and exchange parts, larynx, epiglottis, pleura, inspiration, expiration, external intercostal muscles, spirometer, tidal volume, IRV, ERV, residual volume, vital capacity, total lung capacity, FRC.'
			],
			callout: {
				kind: 'next',
				text: 'Next: how oxygen gets from the alveoli to your cells, and why carbon monoxide is so deadly.'
			},
			changes: ['− bars', '+ the labelled chest as a revision card'],
			metrics: { phase: '12–16 breaths a minute', tv: 'about 500 mL' },
			scene: { entities: { l: lungs(400, 225, { s: 0.92, breath: 1, labels: true }) } }
		}
	],
	quiz: [
		{
			kind: 'number',
			question:
				'A student’s tidal volume is 500 mL, inspiratory reserve 3000 mL and expiratory reserve 1100 mL. What is the vital capacity in mL?',
			answer: 4600,
			tolerance: 0,
			unit: 'mL',
			explain: 'Vital capacity = IRV + TV + ERV = 3000 + 500 + 1100 = 4600 mL.'
		},
		{
			kind: 'choice',
			question: 'Which of these can a spirometer NOT measure directly?',
			choices: [
				{ text: 'Tidal volume' },
				{ text: 'Vital capacity' },
				{ text: 'Residual volume', correct: true },
				{ text: 'Expiratory reserve volume' }
			],
			explain: 'Residual volume never leaves the lungs, so it never passes through the spirometer.'
		},
		{
			kind: 'choice',
			question: 'You breathe out quietly while reading. What mainly pushes the air out?',
			choices: [
				{ text: 'The diaphragm contracting upwards' },
				{ text: 'The lungs and chest springing back as the muscles relax', correct: true },
				{ text: 'The abdominal muscles squeezing hard' },
				{ text: 'The alveoli contracting' }
			],
			explain:
				'Quiet expiration is passive: the breathing muscles relax and the stretched lungs and chest wall recoil.'
		},
		{
			kind: 'choice',
			question: 'What makes the “hic” sound of a hiccup?',
			choices: [
				{ text: 'Air escaping from the stomach' },
				{ text: 'The lungs popping' },
				{ text: 'The heart missing a beat' },
				{ text: 'Air rushing in and hitting the suddenly closed glottis', correct: true }
			],
			explain:
				'The diaphragm contracts involuntarily, air starts in, and the glottis snaps shut, stopping it with a “hic”.'
		}
	]
};

export default lesson;
