import type { Entity } from '@dfs/engine';
import { animal } from '@dfs/kit-bio-2d';
import { circle, rect, segment, table, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Course map: curriculum/zoology/README.md, module 02, `keeping-warm-and-cool`.
 * Core temperature in healthy adults: a range of roughly 36.5–37.5 °C; it
 * is lowest in the early morning and varies with where it is measured.
 * Wunderlich (1868) popularised 37 °C; later large studies found averages
 * a little lower (about 36.6–36.8 °C). Fever: usually 38 °C or more.
 * Hypothermia: core below 35 °C. Heat stroke: core above about 40 °C with
 * confusion. The hypothalamus is the body's thermostat. Sweat cools only
 * as it evaporates; in hard work in the heat a person can lose more than
 * a litre an hour. Skin arterioles widen (vasodilation) or narrow
 * (vasoconstriction); the vessels do not move. Hair erector muscles raise
 * hairs (goosebumps); shivering makes heat by rapid muscle contractions.
 * Built here from generic shapes: thermometer, feedback loop, skin section.
 */

type Entities = Record<string, Entity>;
const T = (x: number, y: number, s: string, size = 16, o: Record<string, unknown> = {}) =>
	text(x, y, s, { size, ...o });
const arrow = (x1: number, y1: number, x2: number, y2: number, tone = 'ink', width = 3) =>
	segment(x1, y1, x2, y2, { arrow: 'end', width, tone: tone as never });

// ── Step 1: hot and cold ────────────────────────────────────────────────────
function hotCold(): Entities {
	return {
		sun: circle(110, 90, 34, { tone: 'given', filled: true }),
		hot: animal(230, 230, 'human', { s: 1.4, tone: 'error' }),
		hotL: T(230, 360, 'hot day: flushed', 18, { tone: 'error' }),
		cold: animal(570, 230, 'human', { s: 1.4, tone: 'muted' }),
		coldL: T(570, 360, 'cold day: pale, shivering', 18, { tone: 'blue' }),
		wind: T(700, 90, 'cold wind', 16, { tone: 'blue', bold: false }),
		q: T(400, 230, '?', 44, { tone: 'unknown' })
	};
}

// ── Steps 2–3: thermometer ──────────────────────────────────────────────────
const TH = { x: 200, top: 60, bot: 360, lo: 33, hi: 43 };
const ty = (c: number) => TH.bot - ((c - TH.lo) / (TH.hi - TH.lo)) * (TH.bot - TH.top);
function thermometer(zones: boolean): Entities {
	const out: Entities = {
		tube: rect(TH.x - 14, TH.top, 28, TH.bot - TH.top, { fill: 0, width: 2.5, tone: 'ink' }),
		bulb: circle(TH.x, TH.bot + 22, 24, { tone: 'error', filled: true }),
		merc: rect(TH.x - 8, ty(37), 16, TH.bot - ty(37) + 6, { tone: 'error', fill: 0.8, width: 0 }),
		band: rect(TH.x + 20, ty(37.5), 24, ty(36.5) - ty(37.5), {
			tone: 'result',
			fill: 0.7,
			width: 0
		}),
		bandL: T(TH.x + 56, ty(37), 'typical: about 36.5–37.5 °C', 17, {
			anchor: 'start',
			tone: 'result'
		})
	};
	for (const c of [34, 36, 38, 40, 42]) {
		out[`tk${c}`] = segment(TH.x - 14, ty(c), TH.x - 26, ty(c), { width: 2 });
		out[`tl${c}`] = T(TH.x - 32, ty(c), `${c}`, 15, { anchor: 'end', bold: false });
	}
	if (zones) {
		out.fev = rect(TH.x + 20, ty(40), 24, ty(38) - ty(40), { tone: 'given', fill: 0.7, width: 0 });
		out.fevL = T(TH.x + 56, ty(39), 'fever: 38 °C and above', 17, {
			anchor: 'start',
			tone: 'accent'
		});
		out.hs = rect(TH.x + 20, ty(42.5), 24, ty(40) - ty(42.5), {
			tone: 'error',
			fill: 0.8,
			width: 0
		});
		out.hsL = T(TH.x + 56, ty(41.3), 'above about 40 °C: danger of heat stroke', 17, {
			anchor: 'start',
			tone: 'error'
		});
		out.hy = rect(TH.x + 20, ty(35), 24, ty(33.3) - ty(35), { tone: 'blue', fill: 0.7, width: 0 });
		out.hyL = T(TH.x + 56, ty(34.2), 'below 35 °C: hypothermia', 17, {
			anchor: 'start',
			tone: 'blue'
		});
	} else {
		out.day = T(TH.x + 56, ty(37) + 30, 'lowest early morning, highest late afternoon', 15, {
			anchor: 'start',
			bold: false
		});
	}
	return out;
}

// ── Step 4: thermostat loop ─────────────────────────────────────────────────
function loop(): Entities {
	const box = (x: number, y: number, w: number, tone: string) =>
		rect(x, y, w, 56, { tone: tone as never, fill: 0.15, width: 2 });
	return {
		b0: box(300, 40, 200, 'unknown'),
		b0L: T(400, 60, 'hypothalamus', 17, { tone: 'unknown' }),
		b0N: T(400, 82, 'the brain’s thermostat', 14, { bold: false }),
		hot: box(540, 190, 220, 'error'),
		hotL: T(650, 210, 'too hot', 17, { tone: 'error' }),
		hotN: T(650, 232, 'sweat, widen skin vessels', 14, { bold: false }),
		cold: box(40, 190, 220, 'blue'),
		coldL: T(150, 210, 'too cold', 17, { tone: 'blue' }),
		coldN: T(150, 232, 'shiver, narrow skin vessels', 14, { bold: false }),
		mid: box(300, 330, 200, 'result'),
		midL: T(400, 350, 'back to about 37 °C', 17, { tone: 'result' }),
		midN: T(400, 372, 'blood temperature', 14, { bold: false }),
		a1: arrow(500, 80, 600, 185, 'error', 3),
		a2: arrow(300, 80, 200, 185, 'blue', 3),
		a3: arrow(620, 250, 505, 335, 'error', 3),
		a4: arrow(180, 250, 295, 335, 'blue', 3),
		a5: arrow(400, 326, 400, 100, 'muted', 2.5),
		a5L: T(410, 215, 'sensed again', 15, { anchor: 'start', bold: false })
	};
}

// ── Steps 5–7: skin section ─────────────────────────────────────────────────
const SK = { x0: 60, x1: 740, top: 140, epi: 172, derm: 330, fat: 385 };
function skinBase(): Entities {
	return {
		epi: rect(SK.x0, SK.top, SK.x1 - SK.x0, SK.epi - SK.top, {
			tone: 'teal',
			fill: 0.25,
			width: 1.5
		}),
		derm: rect(SK.x0, SK.epi, SK.x1 - SK.x0, SK.derm - SK.epi, {
			tone: 'given',
			fill: 0.15,
			width: 1.5
		}),
		fat: rect(SK.x0, SK.derm, SK.x1 - SK.x0, SK.fat - SK.derm, {
			tone: 'given',
			fill: 0.4,
			width: 1.5
		}),
		fatL: T(SK.x1 - 10, SK.fat - 20, 'fat', 15, { anchor: 'end', bold: false })
	};
}

function sweating(): Entities {
	return {
		...skinBase(),
		gland: circle(200, 290, 26, { tone: 'blue', dashed: true }),
		duct: segment(200, 264, 200, SK.top, { width: 3, tone: 'blue' }),
		glandL: T(240, 300, 'sweat gland', 16, { anchor: 'start', tone: 'blue' }),
		d1: circle(180, 130, 7, { tone: 'blue', filled: true }),
		d2: circle(215, 128, 8, { tone: 'blue', filled: true }),
		d3: circle(245, 131, 6, { tone: 'blue', filled: true }),
		ev1: arrow(190, 115, 170, 60, 'blue', 2.5),
		ev2: arrow(230, 115, 250, 60, 'blue', 2.5),
		evL: T(300, 50, 'water evaporates, carrying heat away', 16, { anchor: 'start', tone: 'blue' }),
		heat: arrow(520, 250, 520, 150, 'error', 3),
		heatL: T(540, 225, 'body heat', 16, { anchor: 'start', tone: 'error' })
	};
}

function vessels(state: string) {
	const hot = state === 'hot';
	const out: Entities = {
		...skinBase(),
		art: segment(300, SK.fat - 10, 300, 200, { width: hot ? 10 : 3, tone: 'error' }),
		top: segment(300, 200, 500, 200, { width: hot ? 10 : 3, tone: 'error' }),
		ven: segment(500, 200, 500, SK.fat - 10, { width: hot ? 10 : 3, tone: 'error' }),
		vL: T(
			400,
			40,
			hot
				? 'vessels widen: more blood near the surface'
				: 'vessels narrow: little blood near the surface',
			16,
			{
				tone: hot ? 'error' : 'blue'
			}
		),
		res: T(
			400,
			415,
			hot
				? 'skin looks red; heat escapes (vasodilation)'
				: 'skin looks pale; heat stays in the core (vasoconstriction)',
			17
		)
	};
	if (hot) {
		out.h1 = arrow(340, 135, 340, 70, 'error', 3);
		out.h2 = arrow(400, 135, 400, 70, 'error', 3);
		out.h3 = arrow(460, 135, 460, 70, 'error', 3);
		out.hL = T(560, 90, 'heat lost', 16, { anchor: 'start', tone: 'error' });
	}
	return { scene: { entities: out }, metrics: { skin: hot ? 'red, warm' : 'pale, cool' } };
}

function goosebumps(): Entities {
	return {
		...skinBase(),
		h1: segment(200, 300, 310, 80, { width: 3, tone: 'ink' }),
		m1: segment(207, 284, 295, SK.epi + 4, { width: 5, tone: 'accent' }),
		h1L: T(215, 395, 'warm: muscle relaxed, hair lies flatter', 15, { bold: false }),
		h2: segment(560, 300, 560, 60, { width: 3, tone: 'ink' }),
		m2: segment(562, 280, 610, SK.epi + 4, { width: 7, tone: 'accent' }),
		bump: circle(560, SK.top - 2, 12, { tone: 'teal', filled: true }),
		h2L: T(565, 395, 'cold: muscle pulls, hair stands up', 15, { bold: false }),
		mL: T(625, 255, 'tiny hair muscle', 15, { anchor: 'start', tone: 'accent' })
	};
}

function others(): Entities {
	return {
		t: table(
			60,
			60,
			[
				['Animal', 'Trick'],
				['dog', 'pants: water evaporates from tongue and airways'],
				['elephant', 'flaps huge, thin ears full of blood vessels'],
				['bird in winter', 'fluffs up its feathers to trap air'],
				['lizard, snake', 'basks in sun or hides in shade: body heat comes from outside']
			],
			{ colW: [170, 510], rowH: 50, header: true, size: 16 }
		),
		snake: animal(400, 370, 'snake', { s: 0.6 }),
		sun: circle(560, 360, 26, { tone: 'given', filled: true })
	};
}

function recap(): Entities {
	return {
		t: table(
			80,
			70,
			[
				['Too hot', 'Too cold'],
				['sweat evaporates, taking heat', 'shivering makes heat'],
				['skin vessels widen: red', 'skin vessels narrow: pale'],
				['hairs lie flat', 'hairs stand up: goosebumps']
			],
			{ colW: [320, 320], rowH: 52, header: true, size: 16 }
		),
		line: T(400, 330, 'The hypothalamus keeps the core at about 36.5–37.5 °C', 18, {
			tone: 'accent'
		})
	};
}

const lesson: LessonInput = {
	id: 'keeping-warm-and-cool',
	title: 'Sweating and shivering: holding 37 °C',
	summary:
		'You go red in the heat and pale in the cold. Both are your body holding its core near 37 °C, using sweat, skin blood vessels, shivering and a thermostat in the brain.',
	level: 'beginner',
	minutes: 9,
	version: 1,
	requires: ['blood-vessels'],
	metrics: [
		{ key: 'core', label: 'Core temperature' },
		{ key: 'skin', label: 'Skin' }
	],
	goals: [
		{ text: 'Give the typical range of body temperature', step: 2 },
		{ text: 'Explain homeostasis as a feedback loop', step: 4 },
		{ text: 'Explain how sweating cools you', step: 5 },
		{ text: 'Explain why skin goes red in heat and pale in cold', step: 6 }
	],
	steps: [
		{
			short: 'Red or pale?',
			chapter: 'problem',
			title: 'Why do you go red in the heat and pale in the cold?',
			body: [
				'After a run on a hot day your face turns red and you drip with sweat. On a freezing morning your fingers go white, you shiver, and your skin turns to goosebumps.',
				'None of this is decided by you. What is your body doing, and why?'
			],
			changes: ['+ a person on a hot day', '+ a person on a cold day', '+ the question'],
			metrics: { core: '?', skin: '?' },
			scene: { entities: hotCold() }
		},
		{
			short: 'About 37 °C',
			chapter: 'explore',
			title: 'Your core stays in a narrow range',
			body: [
				'Measure your temperature in a cold winter and in a scorching summer and you get nearly the same number: roughly <b>36.5–37.5 °C</b>. Keeping the inside of the body steady like this is called <b>homeostasis</b>.',
				'“37 °C” is a round figure from the 1800s. Body temperature differs a little between people, through the day, and between mouth, armpit and ear. Many modern studies find an average slightly below 37 °C.'
			],
			changes: ['− people', '+ a thermometer with the typical range'],
			metrics: { core: 'about 36.5–37.5 °C', skin: '?' },
			scene: { entities: thermometer(false) }
		},
		{
			short: 'Why so steady',
			chapter: 'insight',
			title: 'A few degrees either way is dangerous',
			body: [
				'The chemistry in your cells is run by enzymes that work best near body temperature. Too cold and it slows; too hot and the enzymes start to lose their shape.',
				'A <b>fever</b> (usually 38 °C or more) is the body raising its own set point to fight infection. Above about 40 °C <b>heat stroke</b> can damage the brain. Below 35 °C is <b>hypothermia</b>, when thinking and the heart slow down.'
			],
			callout: {
				kind: 'concept',
				text: 'Enzymes are the proteins that speed up the cell’s chemistry. They are taught in full in Botany; here it is enough that they need the right temperature.'
			},
			changes: ['+ zones: fever, heat stroke, hypothermia'],
			metrics: { core: 'about 36.5–37.5 °C', skin: '?' },
			scene: { entities: thermometer(true) }
		},
		{
			short: 'The thermostat',
			chapter: 'derive',
			title: 'A thermostat in the brain',
			body: [
				'A small part at the base of the brain, the <b>hypothalamus</b>, senses the temperature of the blood flowing through it, and gets reports from nerve endings in the skin.',
				'If you are too hot, it sends signals that cool you. If you are too cold, signals that warm you. When the temperature is back in range, the signals ease off. A change that triggers its own correction is called <b>negative feedback</b>.'
			],
			changes: ['− thermometer', '+ the thermostat loop: hot side and cold side'],
			metrics: { core: 'held near 37 °C', skin: '?' },
			scene: { entities: loop() }
		},
		{
			short: 'Sweat',
			chapter: 'explore',
			title: 'Sweat cools you as it evaporates',
			body: [
				'<b>Sweat glands</b> in the skin pour watery sweat onto the surface. To turn into vapour, the water needs heat, and it takes that heat from your skin. That is why evaporating sweat cools you.',
				'In hard work in the heat, a person can lose more than a litre of sweat an hour, which is why you must drink to replace it.'
			],
			callout: {
				kind: 'warn',
				text: 'Sweat that drips off cools you very little: only evaporating sweat takes heat away. On humid monsoon days sweat evaporates slowly, so you feel hotter at the same temperature.'
			},
			changes: ['− loop', '+ skin in section with a sweat gland', '+ evaporation arrows'],
			metrics: { core: 'held near 37 °C', skin: 'sweating' },
			scene: { entities: sweating() }
		},
		{
			short: 'Red and pale',
			chapter: 'explore',
			title: 'Skin blood vessels widen or narrow',
			body: [
				'Switch between hot and cold. When you are hot, the small arteries leading to your skin <b>widen</b> (vasodilation). More warm blood flows near the surface, the skin looks red, and heat escapes into the air.',
				'When you are cold, they <b>narrow</b> (vasoconstriction). Less blood reaches the skin, so it looks pale and cool, and warm blood stays deep in the body where it is needed.'
			],
			callout: {
				kind: 'warn',
				text: 'Blood vessels do not move up to the surface or down into the body. They stay where they are and change width.'
			},
			changes: ['− sweat gland', '+ a blood vessel loop in the skin', '+ switch: hot or cold'],
			metrics: { core: 'held near 37 °C', ...vessels('hot').metrics },
			interact: {
				kind: 'toggle',
				key: 'state',
				label: 'You feel',
				value: 'hot',
				options: [
					{ value: 'hot', label: 'Hot' },
					{ value: 'cold', label: 'Cold' }
				]
			},
			scene: vessels('hot').scene,
			live: (v) => {
				const r = vessels(String(v.state));
				return { scene: r.scene, metrics: { core: 'held near 37 °C', ...r.metrics } };
			}
		},
		{
			short: 'Shiver, goosebumps',
			chapter: 'explore',
			title: 'Shivering makes heat; goosebumps are a leftover',
			body: [
				'When you are cold, your muscles start to contract rapidly, on their own: <b>shivering</b>. The muscles do no useful movement, so almost all the energy they release becomes heat.',
				'Tiny muscles pull each hair upright, making goosebumps. In a furry animal, raised fur traps a thicker layer of still air, which insulates. Our body hair is too thin for this to help much.'
			],
			callout: {
				kind: 'tip',
				text: 'Newborn babies cannot shiver well. They keep warm with a special brown fat that releases heat directly, which is why newborns are wrapped up.'
			},
			changes: ['− vessel loop', '+ two hairs: flat and raised', '+ the hair muscle'],
			metrics: { core: 'held near 37 °C', skin: 'goosebumps' },
			scene: { entities: goosebumps() }
		},
		{
			short: 'Other animals',
			chapter: 'insight',
			title: 'Other animals have other tricks',
			body: [
				'Mammals and birds make their own body heat and hold a steady temperature. Dogs have few sweat glands, so they pant. Elephants flap their large ears, which are full of blood vessels.',
				'Reptiles such as lizards and snakes get their heat mainly from outside. A garden lizard basks in the morning sun to warm up and hides in the shade at noon.'
			],
			changes: ['− skin', '+ table of animal tricks', '+ a snake basking'],
			metrics: { core: 'held near 37 °C', skin: '—' },
			scene: { entities: others() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li><b>Homeostasis</b>: keeping the inside steady. Core temperature stays at roughly 36.5–37.5 °C.</li><li>The <b>hypothalamus</b> acts as a thermostat, by <b>negative feedback</b>.</li><li>Too hot: sweat evaporates; skin vessels widen (<b>vasodilation</b>), so skin goes red.</li><li>Too cold: shivering makes heat; skin vessels narrow (<b>vasoconstriction</b>), so skin goes pale; goosebumps.</li><li>Fever is 38 °C or more; below 35 °C is hypothermia.</li></ul>',
				'Exam words: homeostasis, hypothalamus, negative feedback, sweat gland, vasodilation, vasoconstriction, shivering.'
			],
			callout: {
				kind: 'next',
				text: 'Next module: movement, nerves and senses. Why can’t you tickle yourself?'
			},
			changes: ['− animals', '+ summary: hot and cold'],
			metrics: { core: 'about 36.5–37.5 °C', skin: 'red when hot, pale when cold' },
			scene: { entities: recap() }
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'Why do you feel hotter on a humid day than on a dry day at the same temperature?',
			choices: [
				{ text: 'Humid air holds more heat from the sun' },
				{ text: 'You stop sweating in humid air' },
				{ text: 'Sweat evaporates more slowly, so it takes less heat away', correct: true },
				{ text: 'Skin blood vessels cannot widen in humid air' }
			],
			explain:
				'Sweat cools only as it evaporates, and evaporation is slow when the air is already full of water vapour.'
		},
		{
			kind: 'choice',
			question: 'Your fingers go white in cold water. What has happened?',
			choices: [
				{ text: 'Blood vessels moved deeper into the hand' },
				{ text: 'Small arteries to the skin narrowed, letting less blood through', correct: true },
				{ text: 'The blood in the fingers froze' }
			],
			explain:
				'Vasoconstriction narrows the vessels feeding the skin, so less warm blood reaches it; the vessels do not move.'
		},
		{
			kind: 'choice',
			question: 'Which of these readings is a fever in an adult?',
			choices: [
				{ text: '36.6 °C' },
				{ text: '37.2 °C' },
				{ text: '36.9 °C' },
				{ text: '38.5 °C', correct: true }
			],
			explain:
				'A fever is usually 38 °C or more; the others are inside the typical range of about 36.5–37.5 °C.'
		}
	]
};

export default lesson;
