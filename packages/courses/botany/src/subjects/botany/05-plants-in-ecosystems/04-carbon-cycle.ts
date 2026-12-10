import type { Entity } from '@dfs/engine';
import { axes, plot, rect, segment, text, type Frame } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Course map: curriculum/botany/README.md, module 05, carbon-cycle.
 * Facts (NCERT Class 12 "Ecosystem"; Campbell; NOAA Global Monitoring
 * Laboratory; Global Carbon Project): Charles David Keeling began
 * continuous CO₂ measurements at Mauna Loa, Hawaii, in 1958. The record
 * rises every year with a seasonal swing of roughly 6 ppm: highest around
 * May, lowest around September–October, because land plants (mostly in the
 * Northern Hemisphere, which has most of the land) take up CO₂ in the
 * northern growing season. Pre-industrial CO₂ was about 280 ppm; the annual
 * mean passed 420 ppm in the 2020s (about 424 ppm in 2024). Plotted points
 * for the long record are rounded values (ice cores before 1958, Mauna Loa
 * after). The oceans take up roughly a quarter of the CO₂ released by
 * people each year, which makes seawater more acidic. Coal formed mostly
 * from plants of swamp forests about 300 million years ago (Carboniferous);
 * oil and natural gas mostly from tiny marine organisms.
 *
 * The cycle diagram (boxes and arrows) is built from generic shapes; the
 * seasonal curve has the right shape and size but is not real data.
 */

type Entities = Record<string, Entity>;

// ── The seasonal curve ──────────────────────────────────────────────────────
const K: Frame = { x: 110, y: 90, w: 560, h: 260, xmin: 0, xmax: 3, ymin: 405, ymax: 427 };
function keeling(t: number): number {
	// Peak about mid-May, low about late September, swing about 6 ppm: the
	// second harmonic makes the fall (summer growth) faster than the rise.
	return (
		412 + 2.5 * t + 3 * Math.cos(2 * Math.PI * (t - 0.34)) + Math.cos(4 * Math.PI * (t - 0.35))
	);
}
function seasonal(explained: boolean): Entities {
	const pts: number[] = [];
	for (let t = 0; t <= 3.001; t += 0.02)
		pts.push(Math.round(t * 100) / 100, Math.round(keeling(t) * 100) / 100);
	const out: Entities = {
		ax: axes(K, { xstep: 1, ystep: 5, xlabel: 'years', ylabel: 'CO₂ (ppm)' }),
		curve: plot(K, pts, { tone: 'muted', width: 3 }),
		head: text(400, 40, 'Carbon dioxide in the air, Mauna Loa, Hawaii', { size: 18 }),
		note: text(690, 420, 'shape only', { size: 14, bold: false, anchor: 'end' })
	};
	if (!explained)
		out.q = text(400, 70, 'Why does it rise and fall every year?', { size: 17, tone: 'unknown' });
	else {
		const pk = (t: number) =>
			[K.x + (t / 3) * K.w, K.y + K.h - ((keeling(t) - 405) / 22) * K.h] as const;
		const [px, py] = pk(1.37);
		const [tx, ty] = pk(1.87);
		out.peak = text(px, py - 22, 'May: highest', { size: 15, tone: 'error' });
		out.trough = text(tx, ty + 26, 'Sept–Oct: lowest', { size: 15, tone: 'result' });
		out.sum = text(444, 70, 'northern summer: forests take CO₂ in, so it falls', {
			size: 16,
			tone: 'result'
		});
	}
	return out;
}

// ── The cycle, revealed in stages ───────────────────────────────────────────
function box(
	id: string,
	x: number,
	y: number,
	w: number,
	label: string,
	tone: 'muted' | 'result' | 'given' | 'accent' | 'blue' | 'ink'
): Entities {
	return {
		[`${id}Box`]: rect(x, y, w, 56, { tone, fill: 0.15, width: 2 }),
		[`${id}T`]: text(x + w / 2, y + 28, label, { size: 16 })
	};
}
const arr = (
	x1: number,
	y1: number,
	x2: number,
	y2: number,
	tone: 'result' | 'accent' | 'muted' | 'error' | 'blue' | 'given',
	both = false
) => segment(x1, y1, x2, y2, { tone, width: 3, arrow: both ? 'both' : 'end' });

function cycle(k: number, focus?: string[]): Entities {
	const out: Entities = {
		...box('air', 270, 30, 260, 'CO₂ in the air', 'muted'),
		...box('pl', 40, 200, 170, 'green plants', 'result'),
		photo: arr(285, 88, 95, 198, 'result'),
		photoT: text(130, 125, 'photosynthesis', { size: 15, tone: 'result' })
	};
	if (k >= 2) {
		Object.assign(out, box('an', 315, 200, 170, 'animals', 'given'));
		out.eat = arr(212, 228, 312, 228, 'given');
		out.eatT = text(262, 248, 'eaten', { size: 14, tone: 'given' });
		out.pr = arr(175, 198, 330, 88, 'accent');
		out.prT = text(300, 168, 'respiration', { size: 15, tone: 'accent' });
		out.ar = arr(420, 198, 420, 88, 'accent');
		out.arT = text(430, 140, 'respiration', { size: 15, tone: 'accent', anchor: 'start' });
	}
	if (k >= 3) {
		Object.assign(out, box('dead', 315, 330, 170, 'dead remains, dung', 'accent'));
		out.die1 = arr(125, 258, 310, 352, 'muted');
		out.die1T = text(165, 330, 'death, fallen leaves', { size: 14, tone: 'muted' });
		out.die2 = arr(400, 258, 400, 328, 'muted');
		out.die2T = text(410, 294, 'death, dung', { size: 14, tone: 'muted', anchor: 'start' });
		out.dec = arr(490, 335, 522, 90, 'accent');
		out.decT = text(525, 300, 'decomposers respire', { size: 14, tone: 'accent', anchor: 'start' });
	}
	if (k >= 4) {
		Object.assign(out, box('fos', 590, 330, 170, 'coal, oil, gas', 'ink'));
		out.fosA = arr(487, 372, 588, 372, 'muted');
		out.fosT = text(538, 405, 'millions of years', { size: 14, tone: 'muted' });
		out.burn1 = segment(772, 328, 772, 58, { tone: 'error', width: 3 });
		out.burn2 = arr(772, 58, 533, 58, 'error');
		out.burnT = text(764, 290, 'burning', { size: 15, tone: 'error', anchor: 'end' });
	}
	if (k >= 5) {
		Object.assign(out, box('sea', 590, 180, 150, 'oceans', 'blue'));
		out.seaA = arr(535, 88, 625, 178, 'blue', true);
		out.seaT = text(600, 112, 'dissolves', { size: 14, tone: 'blue', anchor: 'start' });
	}
	if (focus) {
		for (const key of Object.keys(out)) {
			if (![...focus, 'air'].some((f) => key.startsWith(f))) {
				out[key] = { ...out[key]!, alpha: 0.35 };
			}
		}
	}
	return out;
}

// ── Step 7: the long rise ───────────────────────────────────────────────────
const L: Frame = { x: 110, y: 80, w: 560, h: 280, xmin: 1750, xmax: 2030, ymin: 260, ymax: 440 };
function rise(): Entities {
	const pts = [
		1750, 278, 1850, 285, 1900, 296, 1950, 311, 1960, 317, 1980, 339, 2000, 370, 2010, 390, 2020,
		414, 2024, 424
	];
	return {
		ax: axes(L, { xstep: 50, ystep: 40, xlabel: 'year', ylabel: 'CO₂ (ppm)' }),
		line: plot(L, pts, { tone: 'error', width: 3, dots: [1750, 278, 2024, 424] }),
		head: text(400, 30, 'Carbon dioxide in the air since 1750 (rounded)', { size: 18 }),
		lo: text(230, 300, 'about 280 ppm', { size: 16, tone: 'muted' }),
		hi: text(560, 105, 'over 420 ppm', { size: 16, tone: 'error' })
	};
}

const lesson: LessonInput = {
	id: 'carbon-cycle',
	title: 'The carbon cycle: the planet breathing',
	summary:
		'Carbon dioxide measured on a mountain in Hawaii rises and falls every year, like the planet breathing. Follow carbon from the air into plants and animals, through decomposers, fossil fuels and the oceans, and back.',
	level: 'beginner',
	minutes: 9,
	version: 1,
	requires: ['decomposers-and-soil', 'plant-respiration'],
	metrics: [
		{ key: 'out', label: 'Takes CO₂ out' },
		{ key: 'in', label: 'Puts CO₂ back' }
	],
	goals: [
		{ text: 'Explain how photosynthesis removes carbon dioxide from the air', step: 2 },
		{ text: 'Name the processes that return it', step: 4 },
		{ text: 'Explain the yearly rise and fall at Mauna Loa', step: 5 },
		{ text: 'Explain why fossil fuels add carbon dioxide', step: 6 },
		{ text: 'Draw the whole carbon cycle', step: 8 }
	],
	steps: [
		{
			short: 'Hawaii’s curve',
			chapter: 'problem',
			title: 'The planet breathes',
			body: [
				'Since 1958, scientists have measured carbon dioxide in the air high on Mauna Loa, a volcano in Hawaii, far from cities and forests.',
				'The line climbs year after year, but it also wiggles: every year it rises for a few months, then falls, then rises again, like slow breathing. <b>What is the planet doing?</b>'
			],
			changes: ['+ carbon dioxide over three years: a rising, wiggling line'],
			metrics: { out: '?', in: '?' },
			scene: { entities: seasonal(false) }
		},
		{
			short: 'Photosynthesis',
			chapter: 'explore',
			title: 'Plants pull carbon out of the air',
			body: [
				'Carbon is in every sugar, protein and fat in your body. Almost all of it entered the living world through photosynthesis, most of it in a leaf.',
				'In <b>photosynthesis</b>, plants take carbon dioxide from the air and build its carbon into sugar: $\\ce{6CO2 + 6H2O -> C6H12O6 + 6O2}$, using light and chlorophyll. From sugar, plants build their whole bodies.'
			],
			changes: ['− graph', '+ CO₂ in the air', '+ green plants', '+ arrow: photosynthesis'],
			metrics: { out: 'photosynthesis', in: '?' },
			scene: { entities: cycle(1) }
		},
		{
			short: 'Respiration',
			chapter: 'explore',
			title: 'Everything alive puts it back',
			body: [
				'Animals eat plants, and the carbon passes on. To get energy from food, plants and animals both carry out <b>respiration</b>: sugar is broken down with oxygen, and carbon dioxide goes back into the air.',
				'Plants respire all the time, day and night. In daylight a growing plant takes in more carbon dioxide for photosynthesis than it gives out.'
			],
			callout: {
				kind: 'warn',
				text: 'Plants do not respire only at night. They respire every second; by day, photosynthesis is usually faster, so the net flow is into the leaf.'
			},
			changes: ['+ animals', '+ arrow: eaten', '+ two respiration arrows back to the air'],
			metrics: { out: 'photosynthesis', in: 'respiration' },
			scene: { entities: cycle(2) }
		},
		{
			short: 'Decomposers',
			chapter: 'explore',
			title: 'Rot returns carbon too',
			body: [
				'Leaves fall, animals die, dung drops. The <b>decomposers</b>, fungi and bacteria, feed on all of it. They respire too, so the carbon in the dead material goes back to the air as carbon dioxide.',
				'This is where most of the carbon in fallen leaves went in the last lesson.'
			],
			changes: ['+ dead remains and dung', '+ arrows: death, decomposers respire'],
			metrics: { out: 'photosynthesis', in: 'respiration, decay' },
			scene: { entities: cycle(3) }
		},
		{
			short: 'The yearly breath',
			chapter: 'prove',
			title: 'Why the curve wiggles',
			body: [
				'Most of Earth’s land, and so most of its forests, lies north of the equator. In the northern spring and summer, trees are in leaf and photosynthesis outpaces respiration and decay. Carbon dioxide <b>falls</b>, to a low around September and October.',
				'In the northern autumn and winter, leaves drop and photosynthesis slows, but respiration and decay go on. Carbon dioxide <b>rises</b>, to a peak around May. Charles David Keeling’s record showed this swing, about 6 ppm (parts per million), from its first years.'
			],
			changes: ['− cycle', '+ the Hawaii curve again', '+ the peak in May and the low in autumn'],
			metrics: { out: 'photosynthesis', in: 'respiration, decay' },
			scene: { entities: seasonal(true) }
		},
		{
			short: 'Fossil fuels',
			chapter: 'explore',
			title: 'Carbon locked away, then burned',
			body: [
				'Sometimes dead material does not rot. Coal formed mostly from plants of swamp forests buried about 300 million years ago. Oil and natural gas formed mostly from tiny sea organisms (plankton). Their carbon was locked away underground.',
				'Burning these <b>fossil fuels</b> returns that ancient carbon to the air as carbon dioxide in a few years, far faster than it was stored.'
			],
			changes: ['− curve', '+ the cycle again', '+ coal, oil and gas', '+ arrow: burning'],
			metrics: { out: 'photosynthesis', in: 'respiration, decay, burning' },
			scene: { entities: cycle(4, ['fos', 'burn']) }
		},
		{
			short: 'The long rise',
			chapter: 'explore',
			title: 'Why the line keeps climbing',
			body: [
				'Air trapped in old ice shows that before about 1800 there were roughly <b>280 ppm</b> of carbon dioxide. Since then people have burned more and more fossil fuel and cleared forests.',
				'The level passed <b>420 ppm</b> in the 2020s. The yearly breath is still there; it now rides on a rising line.'
			],
			callout: {
				kind: 'concept',
				text: 'ppm means parts per million: 420 ppm is 420 molecules of carbon dioxide in every million molecules of air, about 0.04 %.'
			},
			changes: ['− cycle', '+ carbon dioxide since 1750'],
			metrics: { out: 'photosynthesis', in: 'respiration, decay, burning' },
			scene: { entities: rise() }
		},
		{
			short: 'Oceans',
			chapter: 'explore',
			title: 'The oceans soak some up',
			body: [
				'Carbon dioxide dissolves in seawater, and passes back out again. At present the oceans take up <b>roughly a quarter</b> of the carbon dioxide people release each year. Sea algae use some of it in photosynthesis.',
				'This slows the rise in the air, but it makes seawater more acidic, which harms corals and shellfish. Together, all these flows make the <b>carbon cycle</b>.'
			],
			changes: ['+ oceans', '+ arrow: carbon dioxide in and out of seawater'],
			metrics: { out: 'photosynthesis, oceans', in: 'respiration, decay, burning' },
			scene: { entities: cycle(5) }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li><b>Photosynthesis</b> takes carbon dioxide out of the air and builds it into sugar.</li><li><b>Respiration</b> (plants, animals, decomposers) puts it back, day and night.</li><li>The Mauna Loa curve dips in the <b>northern summer</b>, when forests are in leaf, and peaks around May.</li><li><b>Fossil fuels</b> are carbon locked away millions of years ago; burning returns it fast.</li><li>About 280 ppm before industry, over 420 ppm now; the oceans take up roughly a quarter of what people release.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: air is 78 % nitrogen, yet farms run short of nitrogen first. Why can’t plants use the air?'
			},
			changes: ['~ the whole cycle'],
			metrics: { out: 'photosynthesis, oceans', in: 'respiration, decay, burning' },
			scene: { entities: cycle(5) }
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'Why does carbon dioxide at Mauna Loa fall from about May to October each year?',
			choices: [
				{ text: 'People burn less fuel in summer' },
				{
					text: 'Northern forests are in leaf, and photosynthesis outpaces respiration',
					correct: true
				},
				{ text: 'Plants stop respiring in summer' },
				{ text: 'The oceans freeze and stop releasing it' }
			],
			explain:
				'Most land plants are in the Northern Hemisphere; their summer growth draws carbon dioxide down.'
		},
		{
			kind: 'choice',
			question: 'A log rots on the forest floor. Where does most of its carbon go?',
			choices: [
				{
					text: 'Into the air as carbon dioxide, from the decomposers’ respiration',
					correct: true
				},
				{ text: 'It is destroyed' },
				{ text: 'It turns into oxygen' }
			],
			explain: 'Fungi and bacteria respire the log’s carbon compounds, releasing carbon dioxide.'
		},
		{
			kind: 'choice',
			question:
				'Which process puts carbon into the air that had been out of the cycle for millions of years?',
			choices: [
				{ text: 'Respiration by animals' },
				{ text: 'Photosynthesis' },
				{ text: 'Decomposition of this year’s leaves' },
				{ text: 'Burning coal and oil', correct: true }
			],
			explain: 'Fossil fuels hold carbon buried long ago; burning releases it quickly.'
		},
		{
			kind: 'number',
			question:
				'Carbon dioxide rose from about 280 ppm before industry to about 420 ppm. By what percentage did it rise?',
			answer: 50,
			tolerance: 1,
			unit: '%',
			explain: 'The rise is 140 ppm, and $140 \\div 280 = 0.5$, a 50 % increase.'
		}
	]
};

export default lesson;
