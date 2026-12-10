import type { Entity, Tone } from '@dfs/engine';
import { counter, panel, polygon, rect, segment, table, text } from '@dfs/kit-math-2d';
import type { CaseStudyInput } from '../schema';

/*
 * Storyboard: curriculum/cases/fuse-rating.md
 * No physics kit yet: the MCB board is a rect holding one MCB (a rect with a
 * lever rect, up when on and down when tripped); the socket is a rect with
 * counter holes; the heater is a rect with a zigzag element (an open
 * polygon, as in the electrical-power lesson); wires are segments. The
 * current bar (as in the electrical-power lesson) is an outline rect and a
 * filled rect, 30 scene units per ampere, with dashed lines at 6, 10 and
 * 16 A.
 *
 * Numbers (checked with python3): mains 230 V. I = P ÷ 230: 500 W 2.2 A,
 * 1000 W 4.3 A, 1500 W 6.5 A, 2000 W 8.7 A, 2500 W 10.9 A, 3000 W 13.0 A,
 * 3500 W 15.2 A, 4000 W 17.4 A. Heat in a wire I²R: (8.7 ÷ 6)² = 2.1 times
 * the heat at 6 A.
 */

type Entities = Record<string, Entity>;

const MAINS = 230;
const RATINGS = [6, 10, 16];
const amps = (w: number) => w / MAINS;
const a1 = (w: number) => `${amps(w).toFixed(1)} A`;

// ── The board, socket and heater ────────────────────────────────────────────
function board(rating: number, tripped: boolean): Entities {
	const tone: Tone = tripped ? 'error' : 'result';
	return {
		boardL: text(140, 70, 'MCB board', { size: 16 }),
		board: rect(60, 90, 160, 220, { tone: 'muted', fill: 0.12, width: 2 }),
		mcb: rect(110, 120, 60, 120, { tone: 'ink', fill: 0.1, width: 2 }),
		lever: rect(128, tripped ? 195 : 135, 24, 30, { tone, fill: 0.8, width: 1.5 }),
		mcbL: text(140, 266, `${rating} A MCB`, { size: 17, tone: tripped ? 'error' : 'ink' }),
		mcbS: text(140, 336, tripped ? 'tripped: OFF' : 'ON', { size: 16, tone })
	};
}

function zigzag(cx: number, cy: number, hw: number, teeth: number, amp: number): number[] {
	const pts: number[] = [cx - hw - 20, cy, cx - hw, cy];
	for (let i = 0; i < teeth; i++)
		pts.push(cx - hw + ((i + 0.5) * 2 * hw) / teeth, cy + (i % 2 === 0 ? -amp : amp));
	pts.push(cx + hw, cy, cx + hw + 20, cy);
	return pts;
}

function heaterScene(rating: number, on: boolean, current: string, currentTone: Tone): Entities {
	return {
		...board(rating, !on),
		wire1: segment(220, 200, 330, 200, { width: 3 }),
		socket: rect(330, 170, 60, 60, { tone: 'muted', fill: 0.15, width: 2 }),
		holeL: counter(350, 200, { r: 5, tone: 'ink' }),
		holeN: counter(370, 200, { r: 5, tone: 'ink' }),
		cable: polygon([390, 200, 420, 210, 440, 190, 470, 190], { open: true, width: 4 }),
		heater: rect(470, 120, 270, 140, { tone: 'muted', fill: 0.15, width: 2.5 }),
		elem: polygon(zigzag(605, 190, 95, 9, 26), {
			open: true,
			tone: on ? 'error' : 'muted',
			width: 4
		}),
		heaterL: text(605, 90, 'room heater: 2000 W, 230 V', { size: 17 }),
		cur: text(605, 300, current, { size: 19, tone: currentTone })
	};
}

function problem(revealed: boolean): Entities {
	return revealed
		? {
				...heaterScene(10, true, 'current: 8.7 A', 'result'),
				q: text(400, 395, 'a 10 A MCB: the heater runs', { size: 20, tone: 'result' })
			}
		: {
				...heaterScene(6, false, 'current: ? A', 'unknown'),
				q: text(400, 395, 'Which MCB does the heater need?', { size: 20, tone: 'unknown' })
			};
}

// ── Step 4: the current bar ─────────────────────────────────────────────────
const BAR = { x: 100, y: 220, w: 600, h: 34, perA: 30 };

function load(w: number) {
	const I = amps(w);
	const e: Entities = {
		name: text(400, 60, `plugged in: ${w} W`, { size: 24 }),
		work: text(400, 115, `$I = P \\div V = ${w} \\div 230 \\approx ${I.toFixed(1)}$ A`, {
			size: 21
		}),
		barBox: rect(BAR.x, BAR.y, BAR.w, BAR.h, { tone: 'muted', fill: 0, width: 1.5 }),
		barFill: rect(BAR.x, BAR.y, BAR.perA * I, BAR.h, { tone: 'accent', fill: 0.6, width: 1.5 })
	};
	RATINGS.forEach((r, i) => {
		const x = BAR.x + r * BAR.perA;
		const trips = I > r;
		e[`lim${r}`] = segment(x, BAR.y - 14, x, BAR.y + BAR.h + 8, {
			width: 2.5,
			dashed: true,
			tone: 'error'
		});
		e[`lim${r}L`] = text(x, BAR.y - 30, `${r} A`, { size: 15, tone: 'error' });
		e[`ver${r}`] = text(160 + 240 * i, 380, `${r} A MCB: ${trips ? 'trips' : 'holds'}`, {
			size: 18,
			tone: trips ? 'error' : 'result'
		});
	});
	for (let k = 0; k <= 20; k += 4)
		e[`tick${k}`] = text(BAR.x + k * BAR.perA, BAR.y + BAR.h + 24, `${k} A`, {
			size: 14,
			tone: 'muted'
		});
	return {
		scene: { entities: e },
		metrics: {
			P: `${w} W`,
			I: a1(w),
			mcb: I > 16 ? 'more than 16 A' : `${RATINGS.find((r) => r >= I)} A or more`
		}
	};
}

// ── Step 5: thin and thick wires ────────────────────────────────────────────
function wires(): Entities {
	return {
		thinL: text(210, 110, 'thin wire, made for 6 A', { size: 17, anchor: 'middle' }),
		thin: rect(60, 140, 300, 8, { tone: 'error', fill: 0.85, width: 1 }),
		thinH: text(210, 180, 'at 8.7 A: 2.1 times the heat', { size: 17, tone: 'error' }),
		thickL: text(210, 250, 'thicker wire, made for 16 A', { size: 17 }),
		thick: rect(60, 275, 300, 24, { tone: 'accent', fill: 0.6, width: 1.5 }),
		thickH: text(210, 330, 'less resistance: stays cool', { size: 17, tone: 'result' }),
		heat: panel(
			420,
			90,
			350,
			[
				'heat in a wire: $P = I^2 R$',
				'at 6 A: $6^2 R = 36R$',
				'at 8.7 A: $8.7^2 R = 75.7R$',
				'$75.7 \\div 36 = 2.1$ times the heat',
				'thicker wire: smaller $R$'
			],
			{ title: 'Heat in the wire', size: 16, lineH: 40, highlight: 3 }
		)
	};
}

const study: CaseStudyInput = {
	category: 'home',
	uses: ['electrical-power', 'current'],
	lesson: {
		id: 'fuse-rating',
		title: 'Why a heater needs a thicker wire',
		summary:
			'A 2000 W room heater keeps tripping the bedroom’s 6 A circuit. Work out the current it draws, which fuse or circuit breaker it needs, and why its circuit has thicker wires.',
		level: 'beginner',
		minutes: 6,
		version: 1,
		requires: [],
		metrics: [
			{ key: 'P', label: 'Power' },
			{ key: 'I', label: 'Current' },
			{ key: 'mcb', label: 'MCB needed' }
		],
		steps: [
			{
				short: 'It keeps tripping',
				chapter: 'problem',
				title: 'Why does the heater trip the switch?',
				body: [
					'On a cold night, Meera plugs a <b>2000 W</b> room heater into a bedroom socket. A minute later the lights go out: the <b>6 A</b> circuit breaker on the board has tripped.',
					'A circuit breaker, or MCB (miniature circuit breaker), switches off when the current is more than its rating. Which one would let the heater run?'
				],
				callout: {
					kind: 'concept',
					text: 'An MCB does the job of an old fuse, a thin wire that melts when the current is too big. An MCB can be switched back on.'
				},
				changes: ['+ MCB board, 6 A, tripped', '+ socket and heater', '+ current: ? A'],
				metrics: { P: '2000 W', I: '?', mcb: '?' },
				scene: { entities: problem(false) }
			},
			{
				short: 'Your guess',
				chapter: 'predict',
				title: 'Which MCB?',
				body: [
					'The mains in Indian homes is <b>230 V</b>. MCBs for homes come in sizes such as 6 A, 10 A, 16 A and 32 A.'
				],
				revealBody: [
					'<b>10 A.</b> The heater draws about 8.7 A: more than 6 A, so the 6 A MCB trips, but less than 10 A. The next step works it out.'
				],
				changes: ['~ (after you answer) a 10 A MCB, heater on'],
				metrics: { P: '2000 W', I: '?', mcb: '?' },
				predict: {
					question: 'What is the smallest MCB that lets the heater run?',
					choices: [
						{
							text: '3 A: the smaller, the safer',
							hint: 'An MCB smaller than the current trips at once. Safe means matched to the wire, not as small as possible.'
						},
						{
							text: '6 A: a heater is only one appliance',
							hint: 'One heater can pull more current than all the lights and fans together. Work out $I = P \\div V$.'
						},
						{ text: '10 A', correct: true },
						{
							text: '32 A: the bigger, the safer',
							hint: 'It would let the heater run, but it is far from the smallest. A big MCB on a thin wire lets the wire overheat before it trips.'
						}
					]
				},
				scene: { entities: problem(false) },
				live: ({ revealed }) =>
					revealed
						? {
								scene: { entities: problem(true) },
								metrics: { P: '2000 W', I: '8.7 A', mcb: '10 A or more' }
							}
						: {}
			},
			{
				short: 'Work it out',
				chapter: 'derive',
				title: 'Current = power ÷ voltage',
				body: [
					'Power = voltage × current, so current = power ÷ voltage: $I = 2000 \\div 230 \\approx 8.7$ A. Every second, 8.7 coulombs of charge flow through the heater.',
					'8.7 A is more than 6 A, so the 6 A MCB trips. A <b>10 A</b> MCB is the smallest that holds; a 16 A power circuit works too.'
				],
				changes: ['− the board and heater', '+ the working', '+ table of MCBs'],
				metrics: { P: '2000 W', I: '8.7 A', mcb: '10 A or more' },
				scene: {
					entities: {
						calc: panel(
							40,
							70,
							380,
							[
								'$I = \\dfrac{P}{V} = \\dfrac{2000}{230} \\approx 8.7$ A',
								'units: W ÷ V = (J/s) ÷ (J/C) = C/s = A',
								'8.7 A > 6 A: trips',
								'8.7 A < 10 A: holds'
							],
							{ title: 'The heater’s current', size: 17, lineH: 42, highlight: 0 }
						),
						mcbs: table(
							470,
							90,
							[
								['MCB', 'with 8.7 A'],
								['6 A', 'trips'],
								['10 A', 'holds'],
								['16 A', 'holds']
							],
							{ colW: [120, 160], rowH: 44, size: 17, highlightRow: 2, tone: 'accent' }
						),
						rule: text(400, 390, 'pick an MCB just above the current', { size: 20, tone: 'result' })
					}
				}
			},
			{
				short: 'Add more',
				chapter: 'explore',
				title: 'Drag the power',
				body: [
					'Everything on one circuit adds up. Drag the total power plugged in, from a 500 W mixer up to a heater and a 2000 W kettle together.',
					'Each 1000 W adds about 4.3 A. Above about 1380 W a 6 A circuit trips; above about 2300 W a 10 A one does; 16 A lasts until about 3680 W.'
				],
				changes: ['− the working', '+ current bar with three MCB limits', '+ power slider'],
				metrics: load(2000).metrics,
				interact: {
					kind: 'slider',
					controls: [
						{ key: 'w', label: 'Power plugged in (W)', min: 500, max: 4000, step: 500, value: 2000 }
					]
				},
				scene: load(2000).scene,
				live: (vars) => {
					const w = Math.round(Number(vars.w) / 500) * 500;
					return load(Math.min(4000, Math.max(500, w)));
				}
			},
			{
				short: 'A thicker wire',
				chapter: 'insight',
				title: 'The MCB protects the wire',
				body: [
					'Every wire has a little resistance, so a current heats it: $P = I^2 R$. The 6 A circuit has thin wire, chosen to stay cool at 6 A. At 8.7 A it would make <b>2.1 times the heat</b>.',
					'A thicker wire has less resistance, so it stays cool with a bigger current. That is why heater, geyser and kettle sockets are on circuits with <b>thicker wires</b> and bigger MCBs.'
				],
				callout: {
					kind: 'warn',
					text: 'Never fit a bigger fuse or MCB to stop it tripping. Its rating is matched to the wire: a bigger one would let a thin wire overheat inside the wall before it switched off.'
				},
				changes: ['− the bar and slider', '+ thin and thick wires', '+ heat in the wire'],
				metrics: { P: '2000 W', I: '8.7 A', mcb: '10 A or more' },
				scene: { entities: wires() }
			},
			{
				short: 'Recap',
				chapter: 'recap',
				title: 'Recap',
				body: [
					'<ul class="takeaways"><li>Current = power ÷ voltage: a 2000 W heater on 230 V draws about 8.7 A.</li><li>An MCB or fuse switches off when the current is more than its rating: 6 A trips, 10 A holds.</li><li>Appliances on one circuit add up their currents.</li><li>Heat in a wire is $I^2 R$, so big currents need thicker wires, and the MCB is matched to the wire.</li><li>Physics used: electrical power; current.</li></ul>'
				],
				callout: {
					kind: 'insight',
					text: 'Before plugging in a heater, iron or kettle, read its power and work out $P \\div 230$. Anything over about 6 A belongs on a power socket.'
				},
				changes: ['− the wires', '+ the heater on its 10 A circuit'],
				metrics: { P: '2000 W', I: '8.7 A', mcb: '10 A or more' },
				scene: { entities: problem(true) }
			}
		]
	}
};

export default study;
