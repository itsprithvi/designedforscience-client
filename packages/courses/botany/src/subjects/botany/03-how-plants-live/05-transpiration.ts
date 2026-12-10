import type { Entity } from '@dfs/engine';
import { glass } from '@dfs/kit-chem-2d';
import { leafSection, plant } from '@dfs/kit-bio-2d';
import { circle, grid, panel, polygon, rect, segment, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Course map: curriculum/botany/README.md, module 03, transpiration.
 * Facts (NCERT Class 11 "Transport in Plants", 11.4): "a fully grown corn
 * plant absorbs almost three litres of water in a day"; "less than 1 per
 * cent of the water reaching the leaves is used in photosynthesis and plant
 * growth. Most of it is lost through the stomata." Transpiration also pulls
 * water up (transpiration pull), carries minerals and cools the leaf.
 * Faster in warm, windy, dry air and in light (stomata open); slower in
 * humid, still, cool air and in the dark. The potometer measures water
 * uptake, which is close to the water lost.
 *
 * The rate bars in step 5 and the potometer reading in step 6 are a worked
 * example, not measurements (said so on the stage). Potometer, wilting
 * plants and turgid / flaccid cells are drawn from generic shapes.
 */

type Entities = Record<string, Entity>;
const LAYERS = [
	'cuticle',
	'upperEpidermis',
	'palisade',
	'chloroplasts',
	'spongy',
	'airSpace',
	'vein',
	'xylem',
	'phloem',
	'lowerEpidermis',
	'stoma',
	'guardCell',
	'gases'
];

/** Points of an ellipse. */
function ell(cx: number, cy: number, rx: number, ry: number, n = 20): number[] {
	const out: number[] = [];
	for (let i = 0; i < n; i++) {
		const a = (i / n) * Math.PI * 2;
		out.push(Math.round(cx + Math.cos(a) * rx), Math.round(cy + Math.sin(a) * ry));
	}
	return out;
}

/** A leaf blade from (x0, y0) to (x1, y1). */
function blade(x0: number, y0: number, x1: number, y1: number, w: number): number[] {
	const dx = x1 - x0;
	const dy = y1 - y0;
	const len = Math.hypot(dx, dy);
	const nx = -dy / len;
	const ny = dx / len;
	const side: [number, number, number][] = [];
	for (let i = 0; i <= 8; i++) {
		const t = i / 8;
		side.push([x0 + dx * t, y0 + dy * t, w * Math.sin(Math.PI * t)]);
	}
	const pts: number[] = [];
	for (const [x, y, h] of side) pts.push(Math.round(x + nx * h), Math.round(y + ny * h));
	for (const [x, y, h] of [...side].reverse())
		pts.push(Math.round(x - nx * h), Math.round(y - ny * h));
	return pts;
}

// ── Step 1: a maize plant ───────────────────────────────────────────────────
function maize(): Entities {
	const out: Entities = {
		p: plant(260, 228, 'monocot'),
		big: text(590, 150, 'almost 3 litres', { size: 30, tone: 'blue' }),
		big2: text(590, 190, 'of water a day', { size: 20 }),
		big3: text(590, 222, 'for one grown maize plant', { size: 16, bold: false }),
		q: text(590, 300, 'Where does it all go?', { size: 22, tone: 'unknown' })
	};
	[
		[150, 140, 120, 70],
		[370, 120, 400, 50],
		[200, 90, 180, 30]
	].forEach(([x0, y0, x1, y1], i) => {
		out[`v${i}`] = segment(x0!, y0!, x1!, y1!, {
			tone: 'blue',
			width: 2.5,
			arrow: 'end',
			dashed: true
		});
	});
	return out;
}

// ── Step 2: the route out ───────────────────────────────────────────────────
function routeOut(): Entities {
	return {
		ls: leafSection(422, 200, {
			show: LAYERS,
			gases: true,
			labels: ['xylem', 'airSpace', 'stoma'],
			highlight: ['xylem', 'airSpace', 'stoma'],
			highlightTone: 'blue',
			names: {
				xylem: '1 water arrives in xylem',
				airSpace: '2 evaporates here',
				stoma: '3 diffuses out'
			}
		}),
		note: text(
			400,
			410,
			'Inside the leaf the air is nearly saturated with water vapour; outside it is drier',
			{
				size: 15,
				bold: false
			}
		)
	};
}

// ── Step 3: less than 1 % ───────────────────────────────────────────────────
function onePercent(): Entities {
	return {
		g: grid(60, 60, 10, 10, { cell: 32, shaded: [0], tone: 'result' }),
		gT: text(220, 410, '100 cups of water reaching the leaves', { size: 15 }),
		info: panel(430, 90, 340, ['Kept and used: less than 1 cup', 'Lost as vapour: all the rest'], {
			title: 'Where the water goes',
			size: 16,
			lineH: 52
		}),
		name: text(600, 330, 'This loss is called transpiration', { size: 18, tone: 'blue' })
	};
}

// ── Step 4: why lose it ─────────────────────────────────────────────────────
function why(phase: number): Entities {
	return {
		p: plant(250, 228, 'dicot', { arrows: ['water'], phase, flower: false }),
		vap1: segment(200, 90, 170, 40, { tone: 'blue', width: 2.5, arrow: 'end', dashed: true }),
		vap2: segment(300, 110, 330, 60, { tone: 'blue', width: 2.5, arrow: 'end', dashed: true }),
		reasons: panel(
			470,
			80,
			300,
			[
				'Open stomata let vapour out',
				'It pulls water up from the roots',
				'The water carries minerals up',
				'Evaporation cools the leaf'
			],
			{ title: 'Losing water is useful', size: 15, lineH: 44 }
		)
	};
}

// ── Step 5: conditions ──────────────────────────────────────────────────────
type Cond = 'humid' | 'hot' | 'windy' | 'dry';
const COND: Record<Cond, { dots: number; bar: number; word: string; note: string }> = {
	humid: { dots: 24, bar: 50, word: 'slow', note: 'Cool, still, humid air' },
	hot: { dots: 10, bar: 170, word: 'fast', note: 'Hot: water evaporates faster' },
	windy: { dots: 4, bar: 150, word: 'fast', note: 'Windy: vapour is blown away' },
	dry: { dots: 5, bar: 160, word: 'fast', note: 'Dry air: a steeper difference' }
};

function conditions(c: Cond) {
	const k = COND[c];
	const out: Entities = {
		ls: leafSection(300, 194, { show: LAYERS, gases: true, light: c === 'hot', s: 0.92 }),
		barBox: rect(620, 160, 70, 200, { tone: 'muted', fill: 0.05, width: 1.5 }),
		bar: rect(620, 360 - k.bar, 70, k.bar, { tone: 'blue', fill: 0.6, width: 0 }),
		barT: text(655, 140, k.word, { size: 20, tone: 'blue' }),
		barL: text(655, 384, 'rate', { size: 16 }),
		barL2: text(655, 408, '(illustration)', { size: 14, bold: false }),
		note: text(300, 30, k.note, { size: 18 })
	};
	for (let i = 0; i < 24; i++) {
		const col = i % 8;
		const row = Math.floor(i / 8);
		const x = c === 'windy' ? 380 + col * 22 + row * 9 : 150 + col * 40 + row * 14;
		out[`d${i}`] = circle(
			i < k.dots ? x : 560,
			i < k.dots ? 360 + row * 22 : 400,
			i < k.dots ? 5 : 0,
			{
				tone: 'blue',
				filled: true
			}
		);
	}
	if (c === 'windy') {
		out.w1 = segment(90, 366, 330, 366, { tone: 'muted', width: 2.5, arrow: 'end' });
		out.w2 = segment(90, 400, 330, 400, { tone: 'muted', width: 2.5, arrow: 'end' });
	}
	return { scene: { entities: out }, metrics: { rate: k.word } };
}

// ── Step 6: potometer ───────────────────────────────────────────────────────
function potometer(min: number) {
	const t = Math.max(0, Math.min(5, Math.round(min)));
	const bx = 650 - 60 * t;
	const out: Entities = {
		stem: segment(200, 250, 200, 80, { tone: 'result', width: 5 }),
		lf1: polygon(blade(200, 200, 120, 160, 16), { tone: 'result', fill: 0.35, width: 2 }),
		lf2: polygon(blade(200, 160, 280, 120, 16), { tone: 'result', fill: 0.35, width: 2 }),
		lf3: polygon(blade(200, 110, 130, 70, 14), { tone: 'result', fill: 0.35, width: 2 }),
		lf4: polygon(blade(200, 90, 260, 50, 12), { tone: 'result', fill: 0.35, width: 2 }),
		bung: rect(184, 240, 32, 18, { tone: 'ink', fill: 0.7, width: 1.5 }),
		tube: rect(186, 258, 28, 76, { tone: 'blue', fill: 0.3, width: 2 }),
		cap: rect(214, 320, 506, 12, { tone: 'blue', fill: 0.3, width: 1.5 }),
		down: rect(708, 332, 12, 60, { tone: 'blue', fill: 0.3, width: 1.5 }),
		bk: glass('beaker', 714, 420, { w: 90, h: 70, fill: 0.6, liquid: 'blue' }),
		bubble: polygon(ell(bx, 326, 9, 5, 16), { tone: 'muted', fill: 0.05, width: 2 }),
		arrow: segment(600, 300, 420, 300, { tone: 'blue', width: 2, arrow: 'end' }),
		arrowT: text(510, 282, 'water drawn towards the shoot', {
			size: 14,
			tone: 'blue',
			bold: false
		}),
		info: panel(330, 60, 300, [`Time: ${t} min`, `Bubble moved: ${6 * t} mm`], {
			title: 'Worked example',
			size: 17
		})
	};
	for (let i = 0; i <= 30; i += 5) {
		const x = 650 - 10 * i;
		out[`tick${i}`] = segment(x, 336, x, i % 10 === 0 ? 352 : 345, { tone: 'ink', width: 1.5 });
		if (i % 10 === 0)
			out[`num${i}`] = text(x, 368, i === 30 ? '30 mm' : String(i), { size: 14, bold: false });
	}
	return { scene: { entities: out }, metrics: { rate: t ? `${6 * t} mm in ${t} min` : '?' } };
}

// ── Step 7: wilting ─────────────────────────────────────────────────────────
function plantCell(x: number, y: number, turgid: boolean, id: string): Entities {
	const inset = turgid ? 4 : 14;
	return {
		[`${id}Wall`]: rect(x - 55, y - 35, 110, 70, { tone: 'result', fill: 0.05, width: 3 }),
		[`${id}Mem`]: rect(x - 55 + inset, y - 35 + inset * 0.6, 110 - 2 * inset, 70 - 1.2 * inset, {
			tone: 'teal',
			fill: 0.12,
			width: 1.5
		}),
		[`${id}Vac`]: polygon(ell(x, y, turgid ? 40 : 24, turgid ? 22 : 13), {
			tone: 'blue',
			fill: 0.35,
			width: 1.5
		})
	};
}

function wilting(): Entities {
	return {
		pot1: polygon([110, 250, 230, 250, 215, 300, 125, 300], {
			tone: 'accent',
			fill: 0.3,
			width: 2
		}),
		st1: segment(170, 250, 170, 80, { tone: 'result', width: 5 }),
		a1: polygon(blade(170, 200, 100, 170, 14), { tone: 'result', fill: 0.35, width: 2 }),
		a2: polygon(blade(170, 160, 240, 130, 14), { tone: 'result', fill: 0.35, width: 2 }),
		a3: polygon(blade(170, 110, 110, 70, 12), { tone: 'result', fill: 0.35, width: 2 }),
		t1: text(170, 40, 'watered: firm', { size: 17 }),
		pot2: polygon([480, 250, 600, 250, 585, 300, 495, 300], {
			tone: 'accent',
			fill: 0.3,
			width: 2
		}),
		st2: polygon([540, 250, 545, 190, 565, 140, 600, 120, 625, 135], {
			tone: 'result',
			width: 5,
			open: true
		}),
		b1: polygon(blade(546, 200, 500, 250, 12), { tone: 'result', fill: 0.35, width: 2 }),
		b2: polygon(blade(560, 150, 600, 205, 12), { tone: 'result', fill: 0.35, width: 2 }),
		b3: polygon(blade(625, 135, 640, 195, 10), { tone: 'result', fill: 0.35, width: 2 }),
		t2: text(560, 40, 'losing water faster than it gets it', { size: 17 }),
		...plantCell(170, 370, true, 'c1'),
		c1T: text(170, 424, 'turgid cell', { size: 15 }),
		...plantCell(560, 370, false, 'c2'),
		c2T: text(560, 424, 'flaccid cell', { size: 15 }),
		mid: text(365, 370, 'cells lose water →', { size: 15, bold: false })
	};
}

// ── Step 8: answer ──────────────────────────────────────────────────────────
function answer(): Entities {
	return {
		p: plant(250, 228, 'monocot', { arrows: ['water'], phase: 1 }),
		v0: segment(150, 140, 120, 70, { tone: 'blue', width: 2.5, arrow: 'end', dashed: true }),
		v1: segment(360, 120, 390, 50, { tone: 'blue', width: 2.5, arrow: 'end', dashed: true }),
		sum: panel(
			460,
			90,
			310,
			[
				'Almost 3 litres in a day',
				'Less than 1 % kept and used',
				'Most leaves through stomata',
				'The price of letting CO₂ in',
				'It lifts water and minerals'
			],
			{ title: 'One maize plant', size: 16, lineH: 40 }
		)
	};
}

const lesson: LessonInput = {
	id: 'transpiration',
	title: 'Transpiration: why plants lose so much water',
	summary:
		'A grown maize plant takes in almost three litres of water a day and keeps less than one per cent of it. Follow the water out through the leaves, and find out why the loss is worth it.',
	level: 'beginner',
	minutes: 9,
	version: 1,
	requires: ['leaves-and-stomata', 'diffusion-and-osmosis'],
	metrics: [{ key: 'rate', label: 'Water loss' }],
	goals: [
		{ text: 'Describe the route water takes out of a leaf', step: 2 },
		{ text: 'Explain why transpiration is useful as well as costly', step: 4 },
		{ text: 'Predict how heat, wind and humidity change the rate', step: 5 },
		{ text: 'Use a potometer reading to work out a rate', step: 6 }
	],
	steps: [
		{
			short: 'Three litres',
			chapter: 'problem',
			title: 'Where does a plant’s water go?',
			body: [
				'A fully grown maize plant takes in almost <b>3 litres</b> of water from the soil every day. A big tree takes in far more.',
				'A plant does not store most of that water, and very little of it ever leaves as liquid. <b>So where does it all go?</b>'
			],
			changes: ['+ a maize plant', '+ the daily water figure'],
			metrics: { rate: '?' },
			scene: { entities: maize() }
		},
		{
			short: 'The way out',
			chapter: 'explore',
			title: 'Out through the leaves, as vapour',
			body: [
				'Water climbs from the roots to the leaves in the xylem. There it soaks the walls of the cells around the air spaces, and <b>evaporates</b> into those spaces.',
				'The air inside a leaf is nearly saturated with water vapour; the air outside is usually drier. So vapour <b>diffuses</b> out through the open stomata, from more to less, as you saw in the lesson on diffusion.'
			],
			changes: ['− plant', '+ leaf section: xylem, air spaces and stoma highlighted'],
			metrics: { rate: '?' },
			scene: { entities: routeOut() }
		},
		{
			short: 'Less than 1 %',
			chapter: 'derive',
			title: 'Almost all of it escapes',
			body: [
				'Textbooks put it plainly: less than <b>1 per cent</b> of the water reaching the leaves is used in photosynthesis and growth. Most of the rest is lost through the stomata.',
				'This loss of water vapour from the parts of a plant above ground, mostly through stomata, is called <b>transpiration</b>.'
			],
			callout: {
				kind: 'concept',
				text: 'A little water also escapes through the cuticle, and through small pores in bark. Stomata account for most of it.'
			},
			changes: ['− leaf section', '+ a grid of 100 cups, one shaded', '+ the name: transpiration'],
			metrics: { rate: '?' },
			scene: { entities: onePercent() }
		},
		{
			short: 'Why lose it',
			chapter: 'insight',
			title: 'A cost with benefits',
			body: [
				'Transpiration is partly the unavoidable price of photosynthesis: stomata open to let carbon dioxide in, and water vapour leaves through the same doors.',
				'But the loss is also useful. Water evaporating from the leaves pulls more water up the xylem behind it, the <b>transpiration pull</b>, and that stream carries <b>minerals</b> up from the roots. Evaporation also <b>cools</b> leaves in strong sun.'
			],
			callout: {
				kind: 'tip',
				text: 'How a column of water can be pulled up a 100 m tree without breaking is a story for a later lesson.'
			},
			changes: ['− grid', '+ a plant with water flowing up', '+ four reasons'],
			metrics: { rate: '?' },
			scene: { entities: why(1) }
		},
		{
			short: 'Heat, wind, air',
			chapter: 'explore',
			title: 'What speeds it up',
			body: [
				'Switch between the conditions. Water evaporates faster when it is <b>warm</b>. <b>Wind</b> carries the vapour away from the leaf surface, and <b>dry air</b> holds little vapour, so the difference between inside and outside is bigger and diffusion is faster.',
				'In still, <b>humid</b> air the vapour collects around the leaf and transpiration slows. <b>Light</b> speeds it up too, because most plants open their stomata in the light.'
			],
			changes: [
				'~ the leaf section returns, smaller',
				'+ vapour outside the leaf',
				'+ switch: conditions, and a rate bar'
			],
			metrics: conditions('humid').metrics,
			interact: {
				kind: 'toggle',
				key: 'cond',
				label: 'Conditions',
				value: 'humid',
				options: [
					{ value: 'humid', label: 'Humid' },
					{ value: 'hot', label: 'Hot' },
					{ value: 'windy', label: 'Windy' },
					{ value: 'dry', label: 'Dry' }
				]
			},
			scene: conditions('humid').scene,
			live: (v) => {
				const c = String(v.cond);
				return conditions(c === 'hot' || c === 'windy' || c === 'dry' ? c : 'humid');
			}
		},
		{
			short: 'Potometer',
			chapter: 'technique',
			title: 'Measuring it with a potometer',
			body: [
				'A <b>potometer</b> measures how fast a cut shoot takes up water. The shoot is sealed into a tube of water joined to a thin glass tube with an air bubble in it. As the leaves lose water, the shoot draws more in, and the bubble moves towards it.',
				'Time the bubble and you have a rate. In this example it moves 6 mm every minute. Drag the slider.'
			],
			callout: {
				kind: 'warn',
				text: 'A potometer really measures water taken up, not water lost. They are nearly equal, because the shoot keeps very little of the water it takes in.'
			},
			changes: ['− leaf section', '+ a potometer with a leafy shoot', '+ slider: minutes'],
			metrics: potometer(0).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 'min', label: 'Minutes', min: 0, max: 5, step: 1, value: 0 }]
			},
			scene: potometer(0).scene,
			live: (v) => potometer(Number(v.min))
		},
		{
			short: 'Wilting',
			chapter: 'explore',
			title: 'When the loss wins: wilting',
			body: [
				'On a hot day a plant can lose water faster than its roots can take it in. Its cells lose water: the vacuoles shrink and the cells go from firm (<b>turgid</b>) to limp (<b>flaccid</b>).',
				'Stems and leaves of soft plants are held up partly by the pressure of their turgid cells, so the plant droops. This is <b>wilting</b>. Water it, or wait for the cooler evening, and it usually recovers.'
			],
			changes: [
				'− potometer',
				'+ a firm plant and a wilted plant',
				'+ a turgid cell and a flaccid cell'
			],
			metrics: { rate: 'faster than uptake' },
			scene: { entities: wilting() }
		},
		{
			short: 'The answer',
			chapter: 'insight',
			title: 'Where the three litres go',
			body: [
				'Back to the maize plant. Of its 3 litres a day, it keeps less than 1 per cent. Almost all the rest leaves its leaves as <b>water vapour</b>, through the stomata.',
				'It is not wasted: it is the price of letting carbon dioxide in, and it powers the stream that lifts water and minerals from the soil.'
			],
			callout: {
				kind: 'insight',
				text: 'Forests transpire so much that they put huge amounts of water back into the air, which can fall again as rain.'
			},
			changes: ['− the two plants', '+ the maize plant with its water stream', '+ summary panel'],
			metrics: { rate: 'almost 3 L a day' },
			scene: { entities: answer() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li><b>Transpiration</b>: water evaporates inside the leaf and diffuses out as vapour, mostly through the <b>stomata</b>.</li><li>Less than 1 % of the water reaching the leaves is used; the rest is transpired.</li><li>It creates the <b>transpiration pull</b>, carries <b>minerals</b> up and <b>cools</b> the leaf.</li><li>Faster when it is warm, windy, dry and bright; slower in still, humid air or the dark.</li><li>A <b>potometer</b> measures water uptake, close to the rate of loss.</li><li>Losing water faster than it is taken up makes cells <b>flaccid</b>: the plant <b>wilts</b>.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: the pipes. Stand a white flower in coloured water and watch the colour climb.'
			},
			changes: ['~ the conditions view, humid'],
			metrics: { rate: 'almost 3 L a day' },
			scene: conditions('humid').scene
		}
	],
	quiz: [
		{
			kind: 'choice',
			question:
				'Washing dries fastest on a warm, windy, dry day. Under which conditions would a plant transpire most slowly?',
			choices: [
				{ text: 'Warm, windy and dry' },
				{ text: 'Cool, still and humid', correct: true },
				{ text: 'Hot, sunny and dry' }
			],
			explain:
				'Cool, still, humid air slows evaporation and diffusion, in the same way as it slows drying washing.'
		},
		{
			kind: 'number',
			question:
				'In a potometer, the bubble moves 45 mm in 9 minutes. What is the rate, in mm per minute?',
			answer: 5,
			unit: 'mm per minute',
			explain: '$45 \\div 9 = 5$ mm per minute.'
		},
		{
			kind: 'choice',
			question: 'Which statement about transpiration is true?',
			choices: [
				{ text: 'It is pure waste and does the plant no good' },
				{ text: 'It happens only at night' },
				{ text: 'Most of the water a plant takes up is used to make sugar' },
				{ text: 'It pulls water and minerals up from the roots', correct: true }
			],
			explain:
				'Evaporation from the leaves draws water up the xylem, carrying dissolved minerals with it.'
		},
		{
			kind: 'choice',
			question: 'A pot plant wilts on a hot afternoon. What has happened to its cells?',
			choices: [
				{ text: 'They have lost water and become flaccid', correct: true },
				{ text: 'They have taken in too much water and burst' },
				{ text: 'Their cell walls have dissolved' }
			],
			explain:
				'When water is lost faster than it is taken up, cells lose their turgor and the soft parts droop.'
		}
	]
};

export default lesson;
