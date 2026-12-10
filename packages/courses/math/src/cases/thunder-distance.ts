import type { Entity } from '@dfs/engine';
import {
	arc,
	counter,
	numberLine,
	panel,
	pie,
	polygon,
	rect,
	segment,
	text
} from '@dfs/kit-math-2d';
import type { CaseStudyInput } from '../schema';

/*
 * Storyboard: curriculum/cases/thunder-distance.md
 * You stand at x 100 on the ground (y 360); the km number line starts at your
 * feet. Steps 1–4 use 150 units per km, steps 5–6 zoom out to 55 units per
 * km. The storm (cloud c0…c3, bolt, sound waves w0…w2) keeps its ids, so it
 * slides along when the scale or the count changes.
 */

type Entities = Record<string, Entity>;

const G = 360;
const YOU = 100;
const SOUND = 343; // m/s, a typical value at about 20 °C

const fmt1 = (v: number) => String(Math.round(v * 10) / 10);

function sky(): Entities {
	return {
		sky: rect(20, 20, 760, G - 20, { tone: 'blue', fill: 0.12, width: 0 }),
		ground: segment(20, G, 780, G, { tone: 'muted', width: 3 }),
		you: counter(YOU, G - 24, { style: 'person', r: 22, tone: 'blue' })
	};
}

/** Cloud and bolt with the strike at scene x `bx`. */
function storm(bx: number): Entities {
	const b = (pts: number[]) => pts.map((v, i) => (i % 2 === 0 ? bx + v : v));
	return {
		c0: pie(bx - 52, 92, 30, 1, { shaded: 1, tone: 'muted' }),
		c1: pie(bx + 52, 92, 30, 1, { shaded: 1, tone: 'muted' }),
		c2: pie(bx - 18, 72, 38, 1, { shaded: 1, tone: 'muted' }),
		c3: pie(bx + 22, 98, 34, 1, { shaded: 1, tone: 'muted' }),
		bolt: polygon(
			b([
				6,
				120,
				-22,
				220,
				-2,
				220,
				-20,
				300,
				0,
				300,
				-6,
				G,
				26,
				270,
				6,
				270,
				24,
				190,
				4,
				190,
				22,
				120
			]),
			{ tone: 'given', fill: 0.95 }
		)
	};
}

/** Sound waves from the strike; `reach` 0–1 is how far the front has got towards you. */
function waves(bx: number, reach: number): Entities {
	const d = bx - YOU;
	const out: Entities = {};
	[0.35, 0.65, 1].forEach((f, i) => {
		out[`w${i}`] = arc(bx, G, Math.max(4, d * reach * f), 160, 180, { tone: 'accent' });
	});
	return out;
}

/** km scale under the ground: `ppk` scene units per km. */
function scale(ppk: number): Entities {
	const max = Math.floor(660 / ppk);
	return {
		nl: numberLine({ x: YOU, y: 395, width: max * ppk, min: 0, max, step: 1 }),
		km: text(60, 395, 'km', { size: 15, tone: 'muted' })
	};
}

function distance(bx: number, label: string, tone: 'unknown' | 'result' | 'given'): Entities {
	const y = G - 130;
	const short = bx - YOU < 140;
	return {
		dArrow: segment(YOU + 6, y, bx - 6, y, { tone, width: 2.5, arrow: 'both' }),
		dL: short
			? text(bx + 34, y, label, { size: 20, tone, anchor: 'start' })
			: text((YOU + bx) / 2, y - 18, label, { size: 20, tone })
	};
}

const NEAR = 150;
const FAR = 55;
const BX = YOU + 2.058 * NEAR;

function near(label: string, tone: 'unknown' | 'result' | 'given', reach = 0.7): Entities {
	return {
		...sky(),
		...storm(BX),
		...waves(BX, reach),
		...scale(NEAR),
		...distance(BX, label, tone),
		count: text(40, 48, '1, 2, 3, 4, 5, 6… BOOM!', {
			size: 16,
			tone: 'ink',
			anchor: 'start'
		})
	};
}

function race(): Entities {
	return {
		light: segment(BX - 8, 200, YOU + 6, G - 40, { tone: 'given', width: 3, dashed: true }),
		lightL: text(515, 175, 'light: about 300,000 km/s', {
			size: 17,
			tone: 'given',
			anchor: 'start'
		}),
		soundL: text(515, 310, 'sound: about 343 m/s', { size: 17, tone: 'accent', anchor: 'start' })
	};
}

/** Storm at `s` seconds on the zoomed-out scale. */
function far(s: number): Entities {
	const km = (s * SOUND) / 1000;
	const bx = YOU + km * FAR;
	return {
		...sky(),
		...storm(bx),
		...waves(bx, 0.95),
		...scale(FAR),
		...distance(bx, `${fmt1(km)} km`, 'result')
	};
}

const DERIVE = [
	'distance = speed × time',
	'$= 343 \\times 6 = 2058$ m',
	'$2058 \\div 1000 \\approx 2.1$ km',
	'1 km: $1000 \\div 343 \\approx 2.9$ s'
];

const study: CaseStudyInput = {
	category: 'health',
	uses: ['rates-and-speed', 'units-of-measurement'],
	lesson: {
		id: 'thunder-distance',
		title: 'Count the seconds to the lightning',
		summary:
			'See the flash, count to the boom, divide by 3. Why counting tells you how far away a storm is.',
		level: 'intermediate',
		minutes: 6,
		version: 1,
		metrics: [
			{ key: 'time', label: 'Delay' },
			{ key: 'dist', label: 'Distance' },
			{ key: 'rule', label: 'Quick rule' }
		],
		steps: [
			{
				short: 'Flash, then boom',
				chapter: 'problem',
				title: 'How far away is the storm?',
				body: [
					'You see a flash of lightning. You count: one, two, three, four, five, six. Then you hear the thunder.',
					'Lightning makes the flash and the thunder at the same moment. So why do they reach you at different times, and how far away was the strike?'
				],
				changes: ['+ storm', '+ you', '+ sound waves', '+ distance ?'],
				metrics: { time: '6 s', dist: '?', rule: '?' },
				scene: { entities: near('? km', 'unknown') }
			},
			{
				short: 'A race',
				chapter: 'insight',
				title: 'Light wins the race',
				body: [
					'Light travels about <b>300,000 km every second</b>. Across 3 km it takes about 10 millionths of a second: for you, no wait at all.',
					'Sound in air is far slower: about <b>343 metres every second</b>, written 343 m/s (at about 20 °C). The thunder is still on its way while you count.'
				],
				callout: {
					kind: 'concept',
					text: "Speed = distance ÷ time. The light's time is so tiny that the whole delay you count is the sound's travel time."
				},
				changes: ['+ light ray', '+ speed labels'],
				metrics: { time: '6 s', dist: '?', rule: '?' },
				scene: { entities: { ...near('? km', 'unknown'), ...race() } }
			},
			{
				short: 'Your guess',
				chapter: 'predict',
				title: 'Six seconds of sound',
				body: ['The sound took about 6 seconds to reach you, moving at about 343 m each second.'],
				revealBody: [
					'About <b>2 km</b>. Six seconds of sound at about 343 m each second is about 2,058 m.'
				],
				changes: ['~ distance ? → about 2 km'],
				metrics: { time: '6 s', dist: '?', rule: '?' },
				predict: {
					question: 'How far away was the lightning?',
					choices: [
						{
							text: 'About 6 km',
							hint: 'That needs sound to go 1 km every second. It goes about 343 m: about a third of that.'
						},
						{ text: 'About 2 km', correct: true },
						{
							text: 'About 343 m',
							hint: '343 m is how far sound goes in one second. You counted six.'
						},
						{ text: 'About 20 km', hint: 'Too far. Sound covers 1 km in about 3 seconds.' }
					]
				},
				scene: { entities: { ...near('? km', 'unknown'), ...race() } },
				live: ({ revealed }) =>
					revealed
						? {
								scene: { entities: { ...near('≈ 2.1 km', 'result'), ...race() } },
								metrics: { time: '6 s', dist: '2.1 km', rule: '?' }
							}
						: {}
			},
			{
				short: 'Work it out',
				chapter: 'derive',
				title: 'Distance = speed × time',
				body: [
					'Distance = speed × time, so $343 \\times 6 = 2058$ m. There are 1,000 m in a kilometre, so that is about <b>2.1 km</b>.',
					'Turn it round: sound needs $1000 \\div 343 \\approx 2.9$ seconds to cover 1 km. Call it <b>3 seconds per km</b>. So: count the seconds and divide by 3.'
				],
				callout: {
					kind: 'warn',
					text: 'You may hear "divide by 5". That rule gives the distance in miles, not kilometres. In km, divide by 3.'
				},
				changes: ['− light ray', '+ panel', '~ sound reaches you'],
				metrics: { time: '6 s', dist: '2.1 km', rule: '2 km' },
				scene: {
					entities: {
						...near('≈ 2.1 km', 'result', 1),
						calc: panel(505, 120, 270, DERIVE, { highlight: 2 })
					}
				}
			},
			{
				short: 'Count again',
				chapter: 'explore',
				title: 'Count any storm',
				body: [
					'Drag the slider to change how many seconds you count. The distance is the seconds × 343 m. As a quick rule, seconds ÷ 3 gives kilometres.',
					'The quick rule gives a little less than the true distance, about 3% short. That errs on the safe side: the storm seems a little closer than it is.'
				],
				changes: ['~ scale zooms out', '~ storm follows the count'],
				metrics: { time: '6 s', dist: '2.1 km', rule: '2 km' },
				interact: {
					kind: 'slider',
					controls: [{ key: 's', label: 'Seconds counted', min: 1, max: 30, step: 1, value: 6 }]
				},
				scene: { entities: far(6) },
				live: (vars) => {
					const s = Math.round(Number(vars.s));
					return {
						scene: { entities: far(s) },
						metrics: {
							time: `${s} s`,
							dist: `${fmt1((s * SOUND) / 1000)} km`,
							rule: `${fmt1(s / 3)} km`
						}
					};
				}
			},
			{
				short: 'Stay safe',
				chapter: 'insight',
				title: 'The 30-second rule',
				body: [
					'Lightning can strike more than 10 km away from the storm that makes it. If you count <b>30 seconds or less</b>, the storm is within about 10 km: go indoors.',
					'Then wait about 30 minutes after the last thunder before going back out. Counting turns a scary sound into a number you can act on.'
				],
				callout: {
					kind: 'tip',
					text: 'Thunder can be heard up to about 15 km away. If you can hear it, the storm is close enough to matter.'
				},
				changes: ['+ danger zone', '+ house', '~ storm at 30 seconds'],
				metrics: { time: '30 s', dist: '10.3 km', rule: '10 km' },
				scene: {
					entities: {
						zone: rect(YOU, G - 50, 10.29 * FAR, 50, { tone: 'error', fill: 0.18, width: 0 }),
						...far(30),
						zoneL: text(400, G - 25, 'lightning can reach here', {
							size: 16,
							tone: 'error'
						}),
						wall: rect(28, G - 56, 46, 56, { tone: 'accent', fill: 0.5 }),
						roof: polygon([22, G - 56, 80, G - 56, 51, G - 86], { tone: 'error', fill: 0.6 }),
						door: rect(44, G - 30, 14, 30, { tone: 'muted', fill: 0.8 })
					}
				}
			},
			{
				short: 'Recap',
				chapter: 'recap',
				title: 'Recap',
				body: [
					'<ul class="takeaways"><li>Light arrives almost instantly; thunder travels at about 343 m/s.</li><li>Distance = speed × time: 6 s × 343 m/s = 2,058 m, about 2 km.</li><li>Quick rule: seconds ÷ 3 = kilometres (÷ 5 is for miles).</li><li>30 seconds or less: go indoors.</li><li>Maths used: rates and speed; units of measurement.</li></ul>'
				],
				callout: {
					kind: 'insight',
					text: 'The same trick measures many things: an echo off a cliff, a firework far away, even how deep the sea is (with sound in water).'
				},
				changes: ['+ summary'],
				metrics: { time: '6 s', dist: '2.1 km', rule: '2 km' },
				scene: {
					entities: {
						...near('6 s → about 2 km', 'result', 1),
						calc: panel(520, 150, 250, ['seconds ÷ 3 = km'], { highlight: 0 })
					}
				}
			}
		]
	}
};

export default study;
