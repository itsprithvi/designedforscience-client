import type { Entity } from '@dfs/engine';
import { circle, counter, numberLine, panel, polygon, segment, text } from '@dfs/kit-math-2d';
import type { CaseStudyInput } from '../schema';

/*
 * Storyboard: curriculum/cases/lightning-distance.md
 * No physics kit yet: the storm cloud is four filled circles, the bolt an
 * open zig-zag polygon, the listener a person counter standing on the ground
 * line (y 290) at x 90; light and sound paths are segments (sound dashed),
 * as in the sound lesson's "clock the bang" step. Steps 1–4 draw the bolt
 * 1.03 km away at 500 scene units per km; the explore step uses 60 units per
 * km with a 0–10 km number line under the ground; step 6 draws the bolt
 * 3 km tall at 80 units per km. Persistent ids: cl0…cl3, bolt, you, dist.
 *
 * Numbers (checked with python3): sound 343 m/s (20 °C), light
 * 3.00 × 10⁸ m/s. 3 s → 343 × 3 = 1029 m = 1.03 km; light covers it in
 * 3.4 μs. 1 km: sound 1000 ÷ 343 = 2.92 s, light 3.3 μs. Slider 3–30 s:
 * 10 s → 3.43 km (rule of 3: 3.3 km), 30 s → 10.29 km (10 km).
 * Step 6: bolt 3 km tall, 1.029 km away: top √(1.029² + 3²) = 3.17 km →
 * 9.2 s. 1 mile = 1609 m → 4.7 s.
 */

type Entities = Record<string, Entity>;

const V = 343; // m/s, sound in air at 20 °C
const T0 = 3; // s, the gap you counted
const D0 = (V * T0) / 1000; // 1.029 km
const km2 = (x: number) => x.toFixed(2);

// ── Layout ──────────────────────────────────────────────────────────────────
const GROUND = 290;
const YOU = 90;

function cloud(cx: number, cy: number): Entities {
	const parts: [number, number, number][] = [
		[-38, 6, 26],
		[-6, -8, 32],
		[30, 2, 28],
		[0, 14, 26]
	];
	const e: Entities = {};
	parts.forEach(([dx, dy, r], i) => {
		e[`cl${i}`] = circle(cx + dx, cy + dy, r, { filled: true, tone: 'muted' });
	});
	return e;
}

/** An open zig-zag bolt from (x, top) down to the ground. */
function bolt(x: number, top: number, wide = 1): Entities {
	const dx = [0, -16, 10, -12, 8, -4, 0];
	const pts: number[] = [];
	dx.forEach((d, i) => pts.push(x + d * wide, top + ((GROUND - top) * i) / (dx.length - 1)));
	return { bolt: polygon(pts, { open: true, width: 4, tone: 'given' }) };
}

const ground = (): Entities => ({
	ground: segment(30, GROUND, 770, GROUND, { width: 3, tone: 'muted' }),
	you: counter(YOU, GROUND - 28, { r: 28, style: 'person', tone: 'teal' })
});

/** Storm 1.03 km away (steps 1–4): bolt at x 605. */
const BX = YOU + D0 * 500;

function storm(label: string, unknown: boolean): Entities {
	return {
		...cloud(BX, 70),
		...bolt(BX, 96),
		...ground(),
		dist: segment(YOU, 320, BX, 320, {
			arrow: 'both',
			width: 2.5,
			tone: unknown ? 'unknown' : 'result'
		}),
		distL: text((YOU + BX) / 2, 348, label, { size: 18, tone: unknown ? 'unknown' : 'result' })
	};
}

function counting(label: string, unknown: boolean): Entities {
	return {
		...storm(label, unknown),
		flashL: text(BX - 40, 150, 'flash!', { size: 18, tone: 'given', anchor: 'end' }),
		count: text(YOU + 10, 205, '1… 2… 3…', { size: 18, anchor: 'start' }),
		boom: text(YOU + 120, 240, 'thunder!', { size: 18, tone: 'accent', anchor: 'start' })
	};
}

// ── Step 3: light against sound ─────────────────────────────────────────────
function race(): Entities {
	return {
		...storm(`${km2(D0)} km`, false),
		light: segment(BX - 30, 200, YOU + 50, 200, {
			arrow: 'end',
			width: 2.5,
			tone: 'given',
			label: 'light: 0.000 003 4 s'
		}),
		sound: segment(BX - 30, 250, YOU + 50, 250, {
			arrow: 'end',
			width: 2.5,
			dashed: true,
			tone: 'accent',
			label: 'sound: 3 s'
		}),
		work: panel(
			150,
			22,
			360,
			[
				'light: 300 000 000 m/s',
				'1 km in about 0.000 003 3 s',
				'sound: 343 m/s',
				'1 km in about 2.9 s'
			],
			{ title: 'Who gets there first?', size: 16, lineH: 28, highlight: 3 }
		)
	};
}

// ── Step 5: count the seconds ───────────────────────────────────────────────
const PXK = 60; // scene units per km

function gap(t: number) {
	const d = (V * t) / 1000;
	const x = YOU + d * PXK;
	const rule = t / 3;
	return {
		scene: {
			entities: {
				...cloud(x, 64),
				...bolt(x, 90, 0.7),
				...ground(),
				ruler: numberLine({
					x: YOU,
					y: 322,
					width: 600,
					min: 0,
					max: 10,
					step: 1,
					tone: 'muted',
					labelEvery: 2
				}),
				rulerL: text(YOU + 624, 322, 'km', { size: 15, anchor: 'start', tone: 'muted' }),
				calc: text(400, 386, `${t} s × 343 m/s = ${Math.round(d * 1000)} m = ${km2(d)} km`, {
					size: 19,
					tone: 'result'
				}),
				rule: text(400, 416, `rule of 3: ${t} ÷ 3 = ${Number(rule.toFixed(1))} km`, {
					size: 17,
					tone: 'muted'
				})
			}
		},
		metrics: { t: `${t} s`, v: `${V} m/s`, d: `${km2(d)} km` }
	};
}

// ── Step 6: why thunder rumbles ─────────────────────────────────────────────
const PX6 = 80; // scene units per km
const BX6 = YOU + D0 * PX6; // 172
const TOP6 = GROUND - 3 * PX6; // 50
const FAR = Math.hypot(D0, 3); // 3.17 km

function rumble(): Entities {
	return {
		...cloud(BX6, 62),
		...bolt(BX6, 80, 0.6),
		...ground(),
		near: segment(BX6 - 6, GROUND - 6, YOU + 30, GROUND - 22, {
			width: 2.5,
			dashed: true,
			tone: 'accent',
			arrow: 'end'
		}),
		far: segment(BX6 - 8, TOP6 + 30, YOU + 12, GROUND - 60, {
			width: 2.5,
			dashed: true,
			tone: 'accent',
			arrow: 'end'
		}),
		farL: text(BX6 + 24, 120, 'from the top: 9.2 s', { size: 16, tone: 'accent', anchor: 'start' }),
		nearL: text(BX6 + 24, 262, 'from the bottom: 3.0 s', {
			size: 16,
			tone: 'accent',
			anchor: 'start'
		}),
		hL: text(BX6 + 24, 190, 'bolt 3 km tall', { size: 16, tone: 'muted', anchor: 'start' }),
		work: panel(
			450,
			60,
			330,
			[
				'bottom: 1.03 km away',
				`sound takes $1029 \\div 343 = 3.0$ s`,
				`top, 3 km up: about ${km2(FAR)} km away`,
				`sound takes $3170 \\div 343 = 9.2$ s`,
				'rumble lasts from 3 s to 9 s'
			],
			{ title: 'One bolt, many distances', size: 16, highlight: 4 }
		)
	};
}

const START = { t: `${T0} s`, v: '?', d: '?' };
const DONE = { t: `${T0} s`, v: `${V} m/s`, d: `${km2(D0)} km` };

const study: CaseStudyInput = {
	category: 'nature',
	uses: ['sound', 'speed'],
	lesson: {
		id: 'lightning-distance',
		title: 'Counting seconds after lightning',
		summary:
			'See the flash, count the seconds, hear the thunder. That count tells you how far away the storm is. Here is the 3-second rule and why it works.',
		level: 'beginner',
		minutes: 5,
		version: 1,
		requires: [],
		metrics: [
			{ key: 't', label: 'Time gap' },
			{ key: 'v', label: 'Speed of sound' },
			{ key: 'd', label: 'Distance' }
		],
		steps: [
			{
				short: 'Flash, then boom',
				chapter: 'problem',
				title: 'How far away was that lightning?',
				body: [
					'A storm is coming. Lightning flashes, and you start counting: one, two, three. Then the thunder rolls in, <b>3 seconds</b> after the flash.',
					'The flash and the thunder were made at the same moment, by the same bolt. How far away did it strike?'
				],
				changes: ['+ storm cloud and bolt', '+ you, counting', '+ the distance: ? km'],
				metrics: START,
				scene: { entities: counting('? km', true) }
			},
			{
				short: 'Your guess',
				chapter: 'predict',
				title: 'How far is 3 seconds?',
				body: [
					'From the sound lesson: sound travels at about 343 m/s in air. Light is far faster.'
				],
				revealBody: [
					'<b>About 1 km.</b> The flash reaches you almost at once. The thunder travels at 343 m/s, so in 3 s it covers about $3 \\times 343 = 1029$ m.'
				],
				changes: ['~ (after you answer) the distance'],
				metrics: START,
				predict: {
					question: 'The thunder came 3 s after the flash. The bolt struck about…',
					choices: [
						{
							text: '343 m away: sound goes 343 m/s',
							hint: '343 m is how far sound goes in one second. You counted three.'
						},
						{ text: 'About 1 km away', correct: true },
						{
							text: 'About 3 km away: a kilometre for each second',
							hint: 'Sound is slower than that: it takes about 3 s, not 1 s, to go 1 km.'
						},
						{
							text: 'Right overhead: they start at the same time',
							hint: 'They do start together, at the bolt. But light reaches you almost at once, and sound takes its time.'
						}
					]
				},
				scene: { entities: counting('? km', true) },
				live: ({ revealed }) =>
					revealed
						? {
								scene: { entities: counting('about 1 km', false) },
								metrics: { t: `${T0} s`, v: `${V} m/s`, d: 'about 1 km' }
							}
						: {}
			},
			{
				short: 'Light wins the race',
				chapter: 'insight',
				title: 'Why you see it before you hear it',
				body: [
					'Light travels at 300 000 000 m/s. It crosses 1 km in about 0.000 003 3 s, far too short to notice. For counting, the flash arrives <b>at once</b>.',
					'Sound is nearly a million times slower: 343 m/s. It takes about <b>2.9 s</b> to cross the same kilometre. The gap you count is the time the sound spent on its way.'
				],
				changes: ['− counting', '+ light and sound paths', '+ the race in numbers'],
				metrics: { t: `${T0} s`, v: `${V} m/s`, d: '?' },
				scene: { entities: race() }
			},
			{
				short: 'Distance = speed × time',
				chapter: 'derive',
				title: 'Distance = speed × time',
				body: [
					'From the speed lesson, speed = distance ÷ time, so <b>distance = speed × time</b>. Sound went for 3 s at 343 m/s: $343\\ \\text{m/s} \\times 3\\ \\text{s} = 1029$ m, about 1.03 km. The units: m/s × s leaves m.',
					'A shortcut: 1 km takes sound $1000 \\div 343 = 2.9$ s, about 3 s. So <b>divide the seconds by 3</b> to get kilometres.'
				],
				callout: {
					kind: 'warn',
					text: 'It is not one kilometre per second. Sound needs about 3 s for each kilometre, so 3 s means about 1 km, not 3 km. (In miles, it is about 5 s per mile.)'
				},
				changes: ['− light and sound paths', '+ the working', '~ the distance: 1.03 km'],
				metrics: DONE,
				scene: {
					entities: {
						...storm(`${km2(D0)} km`, false),
						work: panel(
							150,
							30,
							360,
							[
								'distance = speed × time',
								'$= 343\\ \\text{m/s} \\times 3\\ \\text{s} = 1029$ m',
								'1 km: $1000 \\div 343 = 2.9$ s',
								'km ≈ seconds ÷ 3'
							],
							{ title: 'Speed = distance ÷ time', size: 16, lineH: 30, highlight: 3 }
						)
					}
				}
			},
			{
				short: 'Count the seconds',
				chapter: 'explore',
				title: 'Longer gap, farther storm',
				body: [
					'Drag the slider to change how many seconds you count. Each extra second puts the storm another 343 m away.',
					'Compare the exact answer with the rule of 3. It is a little short, by about 3%, but close enough to judge a storm.'
				],
				callout: {
					kind: 'tip',
					text: 'If you can hear thunder at all, the storm is close enough for lightning to reach you. Go indoors, and wait 30 minutes after the last thunder before going out.'
				},
				changes: ['~ zoom out: a 10 km ruler', '+ slider: seconds counted', '~ the working'],
				metrics: gap(T0).metrics,
				interact: {
					kind: 'slider',
					controls: [{ key: 't', label: 'Seconds counted', min: 3, max: 30, step: 1, value: T0 }]
				},
				scene: gap(T0).scene,
				live: (vars) => gap(Math.min(30, Math.max(3, Math.round(Number(vars.t)))))
			},
			{
				short: 'Why thunder rumbles',
				chapter: 'insight',
				title: 'One crack, a long rumble',
				body: [
					'A bolt is not a dot: it can be several kilometres long. Sound from its bottom, 1.03 km away, arrives first, after 3 s. Sound from its top, 3 km up and about 3.17 km away, arrives <b>about 9 s</b> after the flash.',
					'So one bolt gives a long rumble. Count to the <b>first</b> sound of the thunder: that comes from the nearest part.'
				],
				callout: {
					kind: 'insight',
					text: '343 m/s is the speed in air at 20 °C. In colder air sound is a little slower, about 331 m/s at 0 °C, which changes the answer by only a few percent.'
				},
				changes: ['− the slider', '+ a tall bolt', '+ sound from its top and bottom'],
				metrics: DONE,
				scene: { entities: rumble() }
			},
			{
				short: 'Recap',
				chapter: 'recap',
				title: 'Recap',
				body: [
					'<ul class="takeaways"><li>Light from the bolt arrives almost at once. Thunder travels at about 343 m/s.</li><li>Distance = speed × time: 3 s × 343 m/s = 1029 m, about 1 km.</li><li>Sound takes about 3 s per kilometre: divide the seconds by 3.</li><li>Count to the first sound of the thunder.</li><li>Physics used: sound; speed.</li></ul>'
				],
				callout: {
					kind: 'insight',
					text: 'Count again a minute later. If the gap is shrinking, the storm is coming towards you.'
				},
				changes: ['− the tall bolt', '+ rules'],
				metrics: DONE,
				scene: {
					entities: {
						...storm(`${km2(D0)} km`, false),
						rules: panel(
							150,
							30,
							360,
							['light: arrives at once', 'sound: 343 m/s', 'km ≈ seconds ÷ 3'],
							{ title: 'Rules', size: 17, lineH: 30 }
						)
					}
				}
			}
		]
	}
};

export default study;
