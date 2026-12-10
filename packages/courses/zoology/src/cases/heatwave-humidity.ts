import type { Entity, Tone } from '@dfs/engine';
import { animal, bodyOutline } from '@dfs/kit-bio-2d';
import { circle, panel, rect, segment, table, text } from '@dfs/kit-math-2d';
import type { CaseStudyInput } from '../schema';

/*
 * Case: heatwave-humidity (curriculum/zoology/cases/README.md, row 6).
 * Uses keeping-warm-and-cool (sweat cools only as it evaporates; skin
 * vessels widen; heat stroke above about 40 °C with confusion) and
 * blood-vessels (arteries, capillaries, vasodilation).
 *
 * Numbers (python3):
 * - Wet-bulb temperature from relative humidity with Stull's formula
 *   (Stull 2011, J. Appl. Meteor. Climatol.; valid 5–99 % RH, sea-level
 *   pressure). At 38 °C: 20 % → 21.3 °C, 50 % → 29.2, 60 % → 31.2,
 *   70 % → 33.0, 80 % → 34.8, 90 % → 36.5.
 * - Wet-bulb limit: 35 °C was the theoretical limit (Sherwood & Huber 2010,
 *   PNAS: skin at about 35 °C can no longer lose heat). Vecellio et al.
 *   2022 (J. Appl. Physiol., PSU HEAT project): young healthy adults doing
 *   light activity lost control of core temperature at about 30–31 °C
 *   wet-bulb in warm-humid conditions. README "about 31 °C" kept.
 * - Heat to evaporate water at skin temperature: about 2.4 kJ per gram
 *   (2,400 kJ per litre). A resting adult makes roughly 100 W = 360 kJ an
 *   hour: 360 ÷ 2,400 = 0.15 L of sweat must evaporate each hour once air
 *   is hotter than skin (rounded, typical values).
 * - Skin temperature typically about 33–35 °C; heat stroke: core above about
 *   40 °C with confusion (as in keeping-warm-and-cool).
 * Built from generic shapes: thermometers, the skin section, the bars.
 */

type Entities = Record<string, Entity>;
const T = (x: number, y: number, s: string, size = 16, o: Record<string, unknown> = {}) =>
	text(x, y, s, { size, ...o });
const arrow = (x1: number, y1: number, x2: number, y2: number, tone: Tone = 'ink', width = 3) =>
	segment(x1, y1, x2, y2, { arrow: 'end', width, tone });

const AIR = 38;
/** Stull (2011) wet-bulb temperature, °C, from air temperature and relative humidity (%). */
function wetBulb(t: number, rh: number): number {
	return (
		t * Math.atan(0.151977 * Math.sqrt(rh + 8.313659)) +
		Math.atan(t + rh) -
		Math.atan(rh - 1.676331) +
		0.00391838 * rh ** 1.5 * Math.atan(0.023101 * rh) -
		4.686035
	);
}
const f1 = (v: number) => v.toFixed(1);

// ── A small thermometer ─────────────────────────────────────────────────────
function thermo(p: string, x: number, top: number, reading: string, tone: Tone): Entities {
	return {
		[`${p}t`]: rect(x - 10, top, 20, 120, { tone: 'ink', fill: 0, width: 2 }),
		[`${p}m`]: rect(x - 5, top + 20, 10, 106, { tone: 'error', fill: 0.8, width: 0 }),
		[`${p}b`]: circle(x, top + 134, 17, { tone: 'error', filled: true }),
		[`${p}L`]: T(x, top - 18, reading, 18, { tone })
	};
}

// ── Step 1: same temperature, two cities ────────────────────────────────────
function twoCities(reveal: boolean): Entities {
	return {
		...thermo('dt', 90, 90, '38 °C', 'accent'),
		dry: animal(230, 190, 'human', { s: 1.1 }),
		dryL: T(200, 320, 'dry heat: humidity 20 %', 17, { tone: 'accent' }),
		dryN: T(200, 348, 'sweat dries fast', 16, { bold: false }),
		...thermo('ht', 480, 90, '38 °C', 'accent'),
		wet: animal(620, 190, 'human', { s: 1.1 }),
		wetL: T(590, 320, 'humid heat: humidity 70 %', 17, { tone: 'blue' }),
		wetN: T(590, 348, 'sweat drips off', 16, { bold: false }),
		q: T(
			400,
			400,
			reveal ? 'humid heat: far harder to lose heat' : 'which body is in more danger? ?',
			20,
			{ tone: reveal ? 'error' : 'unknown' }
		)
	};
}

// ── Step 2: the skin can only lose heat by sweating ─────────────────────────
const SK = { x0: 60, x1: 740, top: 200, epi: 228, bot: 380 };
function skin(drips: boolean): Entities {
	const e: Entities = {
		epi: rect(SK.x0, SK.top, SK.x1 - SK.x0, SK.epi - SK.top, {
			tone: 'teal',
			fill: 0.25,
			width: 1.5
		}),
		derm: rect(SK.x0, SK.epi, SK.x1 - SK.x0, SK.bot - SK.epi, {
			tone: 'given',
			fill: 0.12,
			width: 1.5
		}),
		skinL: T(SK.x0 + 10, SK.bot + 22, 'skin, about 35 °C', 16, { anchor: 'start' }),
		airL: T(SK.x0 + 10, 50, 'air at 38 °C: hotter than skin', 17, {
			anchor: 'start',
			tone: 'error'
		}),
		in1: arrow(110, 80, 110, 185, 'error', 3),
		in2: arrow(170, 80, 170, 185, 'error', 3),
		inL: T(190, 130, 'heat flows in, not out', 16, { anchor: 'start', tone: 'error' }),
		ves: segment(380, 330, 700, 330, { width: 10, tone: 'error' }),
		vesL: T(540, 360, 'skin vessels widened: warm blood near the surface', 15, { bold: false }),
		gland: circle(500, 290, 18, { tone: 'blue', dashed: true }),
		duct: segment(500, 272, 500, SK.top, { width: 3, tone: 'blue' }),
		d1: circle(484, 190, 7, { tone: 'blue', filled: true }),
		d2: circle(514, 189, 8, { tone: 'blue', filled: true })
	};
	if (drips) {
		e.drop = circle(560, 250, 9, { tone: 'blue', filled: true });
		e.dropA = arrow(560, 262, 600, 300, 'blue', 2.5);
		e.dropL = T(615, 290, 'drips off', 16, { anchor: 'start', tone: 'blue' });
		e.no = T(560, 100, 'humid air: little evaporation', 17, { tone: 'blue' });
		e.ev = arrow(500, 175, 500, 130, 'muted', 2);
	} else {
		e.ev1 = arrow(484, 175, 470, 110, 'blue', 3);
		e.ev2 = arrow(516, 175, 530, 110, 'blue', 3);
		e.evL = T(560, 90, 'sweat evaporates, carrying heat away', 16, {
			anchor: 'start',
			tone: 'blue',
			w: 220
		});
	}
	return e;
}

// ── Step 3: the arithmetic of sweat ─────────────────────────────────────────
function sweatSums(): Entities {
	const e = skin(false);
	for (const k of ['airL', 'in1', 'in2', 'inL']) delete e[k];
	return {
		...e,
		work: panel(
			60,
			28,
			340,
			[
				'body at rest: about 100 W',
				'= 360 kJ of heat an hour',
				'1 L evaporated: about 2,400 kJ',
				'$360 \\div 2400 = 0.15$ L an hour'
			],
			{ title: 'Sweat needed at rest', size: 15, lineH: 28, highlight: 3 }
		)
	};
}

// ── Step 4: slide the humidity ──────────────────────────────────────────────
const BX = 120;
const BASE = 380;
const PX = 8; // scene units per °C
function humid(rh: number) {
	const tw = wetBulb(AIR, rh);
	const tone: Tone = tw >= 31 ? 'error' : tw >= 28 ? 'given' : 'result';
	const state =
		tw >= 35
			? 'beyond the old 35 °C limit'
			: tw >= 31
				? 'past the 31 °C measured limit'
				: tw >= 28
					? 'getting close to the limit'
					: 'sweat can still cool you';
	return {
		scene: {
			entities: {
				air: rect(BX, BASE - AIR * PX, 90, AIR * PX, { tone: 'accent', fill: 0.4, width: 1.5 }),
				airL: T(BX + 45, BASE + 22, 'air', 16),
				airV: T(BX + 45, BASE - AIR * PX - 18, `${AIR} °C`, 17, { tone: 'accent' }),
				wb: rect(BX + 130, BASE - tw * PX, 90, tw * PX, { tone, fill: 0.5, width: 1.5 }),
				wbL: T(BX + 175, BASE + 22, 'wet-bulb', 16),
				wbV: T(BX + 175, BASE - tw * PX - 18, `${f1(tw)} °C`, 17, { tone }),
				l31: segment(BX - 20, BASE - 31 * PX, BX + 250, BASE - 31 * PX, {
					width: 2,
					dashed: true,
					tone: 'error'
				}),
				l31L: T(BX + 260, BASE - 31 * PX, '31 °C', 15, { anchor: 'start', tone: 'error' }),
				work: panel(
					460,
					70,
					320,
					[
						`air ${AIR} °C, humidity ${rh} %`,
						`wet-bulb: ${f1(tw)} °C`,
						state,
						'limit measured in 2022: about 31 °C'
					],
					{ title: 'How far can sweat cool?', size: 16, lineH: 32, highlight: 2 }
				),
				note: T(620, 300, 'wet-bulb: the coolest that', 15, { bold: false }),
				note2: T(620, 322, 'evaporation can make a wet surface', 15, { bold: false })
			} as Entities
		},
		metrics: { air: `${AIR} °C`, rh: `${rh} %`, wb: `${f1(tw)} °C` }
	};
}

// ── Step 5: how we know ─────────────────────────────────────────────────────
function evidence(): Entities {
	return {
		t: table(
			70,
			70,
			[
				['', 'Wet-bulb limit', 'How it was found'],
				['2010', '35 °C', 'theory: skin at 35 °C stops losing heat'],
				['2022', 'about 31 °C', 'volunteers in a hot, humid room']
			],
			{ colW: [90, 160, 410], rowH: 52, header: true, size: 16, highlightRow: 2 }
		),
		pill: circle(200, 320, 26, { tone: 'error', filled: true }),
		pillL: T(240, 320, 'a swallowed sensor read their core temperature', 16, {
			anchor: 'start',
			bold: false
		}),
		older: T(400, 395, 'older people and people with heart disease: lower still', 17, {
			tone: 'error'
		})
	};
}

// ── Step 6: the strain on blood and heart ───────────────────────────────────
function strain(): Entities {
	return {
		b: bodyOutline(170, 230, { show: ['body', 'heart', 'brain'], highlight: ['heart', 'brain'] }),
		h1: arrow(320, 150, 400, 150, 'error', 3),
		h1L: T(420, 150, 'blood sent to the skin', 16, { anchor: 'start', tone: 'error' }),
		h2: arrow(320, 200, 400, 200, 'blue', 3),
		h2L: T(420, 200, 'water lost as sweat', 16, { anchor: 'start', tone: 'blue' }),
		h3: arrow(320, 250, 400, 250, 'accent', 3),
		h3L: T(420, 250, 'heart beats faster to keep up', 16, { anchor: 'start', tone: 'accent' }),
		h4: arrow(320, 300, 400, 300, 'unknown', 3),
		h4L: T(420, 300, 'less blood for the brain: dizzy, faint', 16, {
			anchor: 'start',
			tone: 'unknown'
		}),
		hs: T(530, 380, 'core above about 40 °C with confusion:', 17, { tone: 'error' }),
		hs2: T(530, 405, 'heat stroke, an emergency', 17, { tone: 'error' })
	};
}

function recap(): Entities {
	return {
		t: table(
			80,
			60,
			[
				['Dry heat, 38 °C', 'Humid heat, 38 °C'],
				['sweat evaporates fast', 'sweat evaporates slowly'],
				['wet-bulb about 21 °C', 'wet-bulb about 33 °C'],
				['body can shed heat', 'heat builds up inside']
			],
			{ colW: [320, 320], rowH: 50, header: true, size: 16 }
		),
		line: T(400, 320, 'Sweat cools only when it evaporates', 19, { tone: 'accent' }),
		line2: T(400, 360, 'Watch the wet-bulb temperature, not just the thermometer', 16, {
			bold: false
		})
	};
}

const study: CaseStudyInput = {
	category: 'home',
	uses: ['keeping-warm-and-cool', 'blood-vessels'],
	lesson: {
		id: 'heatwave-humidity',
		title: 'Why humid heat is more dangerous than dry heat',
		summary:
			'Two cities at 38 °C: one dry, one sticky. Sweat explains why the humid one can overwhelm a healthy body, and what the wet-bulb temperature tells you.',
		level: 'beginner',
		minutes: 6,
		version: 1,
		requires: [],
		metrics: [
			{ key: 'air', label: 'Air temperature' },
			{ key: 'rh', label: 'Humidity' },
			{ key: 'wb', label: 'Wet-bulb' }
		],
		steps: [
			{
				short: 'Two cities, 38 °C',
				chapter: 'problem',
				title: 'Same thermometer, different danger?',
				body: [
					'On the same May afternoon, a city on the northern plains and a city on the coast both reach 38 °C. On the plains the air is dry, with a relative humidity of about 20 %. On the coast it is sticky, about 70 %.',
					'Weather reports often give only the temperature. <b>For a body trying to stay near 37 °C, which afternoon is more dangerous, and why?</b>'
				],
				changes: [
					'+ a dry city and a humid city',
					'+ the same thermometer reading',
					'+ the question'
				],
				metrics: { air: '38 °C', rh: '20 % or 70 %', wb: '?' },
				scene: { entities: twoCities(false) }
			},
			{
				short: 'Only sweat is left',
				chapter: 'derive',
				title: 'When the air is hotter than your skin',
				body: [
					'Your skin is usually about 35 °C or a little lower. When the air is cooler than that, heat leaves the skin on its own. At 38 °C the flow reverses: <b>the air heats you</b>. Widened skin vessels bring warm blood to the surface, but the heat has nowhere to go.',
					'Only one way out is left: <b>sweat</b> that evaporates. Turning water into vapour takes heat, and it takes it from your skin.'
				],
				changes: [
					'− the two cities',
					'+ skin in section',
					'+ heat flowing in from the air',
					'+ evaporating sweat'
				],
				metrics: { air: '38 °C', rh: '?', wb: '?' },
				scene: { entities: skin(false) }
			},
			{
				short: 'How much sweat',
				chapter: 'derive',
				title: 'How much sweat must evaporate?',
				body: [
					'Even at rest your body makes heat, roughly 100 watts: 360 kJ every hour. Evaporating one litre of sweat carries away about 2,400 kJ. So at rest, at least about $360 \\div 2400 = 0.15$ litres must <b>evaporate</b> every hour (rounded, typical values). Work outdoors and it is several times more.',
					'The key word is <b>evaporate</b>. Sweat that rolls off your face takes almost no heat with it.'
				],
				callout: {
					kind: 'warn',
					text: 'A soaked shirt does not mean you are cooling well. In humid air, sweat pours out but cannot evaporate fast enough, so it drips off while your core temperature keeps rising.'
				},
				changes: [
					'− the heat arrows from the air',
					'+ the working: heat made at rest and sweat needed'
				],
				metrics: { air: '38 °C', rh: '?', wb: '?' },
				scene: { entities: sweatSums() }
			},
			{
				short: 'Slide the humidity',
				chapter: 'explore',
				title: 'The wet-bulb temperature',
				body: [
					'Wrap a thermometer bulb in a wet cloth and let air blow over it. Evaporation cools it, and it settles at the <b>wet-bulb temperature</b>: the coolest a wet surface, such as sweaty skin, can get in that air.',
					'Drag the slider. At 38 °C and 20 % humidity, the wet-bulb is about 21 °C, far below skin: sweat cools well. At 70 % it is about 33 °C, too close to skin temperature for sweat to carry enough heat away.'
				],
				changes: ['− the skin', '+ bars: air and wet-bulb temperature', '+ slider: humidity'],
				metrics: humid(20).metrics,
				interact: {
					kind: 'slider',
					controls: [{ key: 'rh', label: 'Humidity (%)', min: 10, max: 90, step: 5, value: 20 }]
				},
				scene: humid(20).scene,
				live: (v) => humid(Math.max(10, Math.min(90, Math.round(Number(v.rh)))))
			},
			{
				short: 'How we know',
				chapter: 'prove',
				title: 'Where is the limit?',
				body: [
					'In 2010, scientists reasoned that at a wet-bulb of <b>35 °C</b> even sweat-soaked skin in a strong wind can lose no heat, so no one could survive it for long. Real bodies are not that efficient.',
					'In 2022, a team at Penn State put young, healthy volunteers in a heated room and raised the humidity while a swallowed sensor tracked their core temperature. Doing light activity, they lost control of it at about <b>31 °C</b> wet-bulb.'
				],
				changes: ['− the bars', '+ a table: the old and the new limit', '+ the swallowed sensor'],
				metrics: { air: '38 °C', rh: '70 %', wb: 'about 33 °C: past the limit' },
				scene: { entities: evidence() }
			},
			{
				short: 'Heart and brain',
				chapter: 'insight',
				title: 'The strain falls on blood and heart',
				body: [
					'To dump heat, the skin vessels stay widened, so a large share of the blood is parked near the surface. Meanwhile sweat drains water from the blood. The heart beats faster to keep the pressure up, and the brain can get too little: dizziness and fainting, called <b>heat exhaustion</b>.',
					'If the core passes about 40 °C and the person becomes confused, it is <b>heat stroke</b>.'
				],
				callout: {
					kind: 'tip',
					text: 'When to get help: confusion, fainting, a seizure or hot skin with odd behaviour in the heat is an emergency (in India, call 108). Dizziness, headache or nausea that does not ease after resting somewhere cool also needs a doctor.'
				},
				changes: ['− the table', '+ a body with heart and brain', '+ the chain of strain'],
				metrics: { air: '38 °C', rh: '70 %', wb: 'about 33 °C' },
				scene: { entities: strain() }
			},
			{
				short: 'Recap',
				chapter: 'recap',
				title: 'Recap',
				body: [
					'<ul class="takeaways"><li>When the air is hotter than your skin (about 35 °C), evaporating sweat is the only way left to lose heat.</li><li>Sweat cools only when it <b>evaporates</b>; at rest at least about 0.15 L an hour must evaporate.</li><li>Humid air slows evaporation. The <b>wet-bulb temperature</b> shows how far sweat can cool: at 38 °C, about 21 °C in dry air but about 33 °C at 70 % humidity.</li><li>Healthy young people lost control of their core temperature at about 31 °C wet-bulb.</li><li>Zoology used: keeping warm and cool (sweat, vasodilation, heat stroke); blood vessels.</li></ul>'
				],
				changes: ['− the body', '+ dry heat and humid heat side by side'],
				metrics: { air: '38 °C', rh: '20 % or 70 %', wb: 'about 21 °C or 33 °C' },
				scene: { entities: recap() }
			}
		],
		quiz: [
			{
				kind: 'choice',
				question:
					'On a 40 °C day, which of these helps the body lose heat once the air is hotter than the skin?',
				choices: [
					{ text: 'Heat flowing from the skin into the air' },
					{ text: 'Sweat evaporating from the skin', correct: true },
					{ text: 'Sweat dripping off the skin' },
					{ text: 'Narrowing the skin blood vessels' }
				],
				explain:
					'Air hotter than skin adds heat, so only evaporation can take heat away; dripping sweat carries almost none.'
			},
			{
				kind: 'choice',
				question:
					'Two days both reach 36 °C. Day A has 30 % humidity, day B 80 %. Which is harder on the body?',
				choices: [
					{ text: 'Day B: its wet-bulb temperature is much higher', correct: true },
					{ text: 'Day A: dry air dehydrates you, so it is always worse' },
					{ text: 'Neither: the temperature is the same, so the risk is the same' }
				],
				explain:
					'Humid air slows evaporation, so the wet-bulb, and the strain on the body, is far higher on day B.'
			},
			{
				kind: 'choice',
				question:
					'After hours of work in humid heat, a labourer is confused and his skin is hot. What is most likely happening?',
				choices: [
					{ text: 'Ordinary tiredness that a nap will fix' },
					{ text: 'A fever from an infection caught at work' },
					{ text: 'Mild thirst' },
					{ text: 'Heat stroke, a medical emergency', correct: true }
				],
				explain:
					'Confusion with a very high core temperature in the heat is heat stroke, which needs emergency care at once.'
			}
		]
	}
};

export default study;
