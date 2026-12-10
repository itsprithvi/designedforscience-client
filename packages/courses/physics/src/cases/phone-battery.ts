import type { Entity } from '@dfs/engine';
import { panel, polygon, rect, text } from '@dfs/kit-math-2d';
import type { CaseStudyInput } from '../schema';

/*
 * Storyboard: curriculum/cases/phone-battery.md
 * No physics kit yet: the left part (x 100–380) is a phone (body and screen
 * rects) with a battery icon on its screen (shell, cap and a green fill
 * rect), joined by a cable (open polygon) to a charger (rect with its power
 * written inside). The right part (x 430–770) holds the working.
 *
 * Numbers (checked with python3): 5000 mAh = 5 A for 1 h = 5 × 3600 =
 * 18 000 C (also 500 mA × 10 h, 250 mA × 20 h). E = 3.85 × 18 000 = 69 300 J
 * = 19.25 Wh (3.85 V × 5 Ah). Battery B: 7.7 V × 4 Ah = 30.8 Wh. 20 W:
 * 69 300 ÷ 20 = 3465 s = 57.75 min (at least 58 min); I = 20 ÷ 3.85 = 5.19 A;
 * 5 ÷ 5.19 = 0.9625 h. At 85%: 57.75 ÷ 0.85 = 67.9 min. Slider: 5 W →
 * 231 min (3 h 51 min), 10 → 116, 18 → 64, 25 → 46, 33 → 35, 45 → 26 min.
 * About 1 W average use: 19.25 h.
 */

type Entities = Record<string, Entity>;

const WH = 19.25; // watt-hours in the battery
const VB = 3.85; // battery voltage
const CHARGERS = [5, 10, 18, 20, 25, 33, 45];

const minutes = (p: number) => (WH / p) * 60;
function clock(m: number): string {
	const total = Math.round(m);
	return total < 60 ? `${total} min` : `${Math.floor(total / 60)} h ${total % 60} min`;
}

// ── The phone and charger ───────────────────────────────────────────────────
function phone(watts: number): Entities {
	return {
		body: rect(110, 60, 150, 290, { tone: 'muted', fill: 0.15, width: 2.5 }),
		screen: rect(122, 84, 126, 236, { tone: 'blue', fill: 0.08, width: 1 }),
		cap: rect(169, 130, 32, 12, { tone: 'ink', fill: 0.6, width: 2 }),
		shell: rect(145, 142, 80, 140, { tone: 'ink', fill: 0, width: 2.5 }),
		charge: rect(152, 149, 66, 126, { tone: 'result', fill: 0.6, width: 1 }),
		cable: polygon([185, 350, 185, 372, 340, 372, 340, 320], {
			open: true,
			tone: 'muted',
			width: 3
		}),
		charger: rect(305, 250, 70, 70, { tone: 'given', fill: 0.2, width: 2 }),
		chargerL: text(340, 285, `${watts} W`, { size: 17, tone: 'given', bold: true }),
		box: text(185, 405, 'battery: 5000 mAh, 3.85 V', { size: 16 })
	};
}

const RX = 430;
const RW = 340;

const known = (): Entities => ({
	known: panel(
		RX,
		50,
		RW,
		[
			'battery: 5000 mAh',
			'battery voltage: 3.85 V',
			'charger: 20 W',
			'energy stored: ?',
			'shortest charge: ?'
		],
		{ title: 'What we know', size: 16, lineH: 32, highlight: 3 }
	)
});

// ── Step 2: two batteries ───────────────────────────────────────────────────
function two(revealed: boolean): Entities {
	const cell = (id: string, y: number, name: string, what: string): Entities => ({
		[`${id}S`]: rect(RX + 20, y, 90, 44, { tone: 'ink', fill: 0.1, width: 2 }),
		[`${id}C`]: rect(RX + 110, y + 13, 8, 18, { tone: 'ink', fill: 0.6, width: 1.5 }),
		[`${id}N`]: text(RX + 135, y + 12, name, { size: 17, anchor: 'start' }),
		[`${id}W`]: text(RX + 135, y + 36, what, { size: 14, anchor: 'start', tone: 'muted' })
	});
	return {
		...cell('a', 80, 'A: 5000 mAh, 3.85 V', 'a phone battery'),
		...cell('b', 180, 'B: 4000 mAh, 7.7 V', 'a two-cell tablet battery'),
		...(revealed
			? {
					eA: text(RX + 20, 300, 'A: $3.85 \\times 5 = 19.25$ Wh', {
						size: 18,
						anchor: 'start',
						tone: 'result'
					}),
					eB: text(RX + 20, 340, 'B: $7.7 \\times 4 = 30.8$ Wh', {
						size: 18,
						anchor: 'start',
						tone: 'result'
					})
				}
			: {
					q: text(RX + 20, 300, 'Which stores more energy?', {
						size: 18,
						anchor: 'start',
						tone: 'unknown'
					})
				})
	};
}

// ── Step 5: pick a charger ──────────────────────────────────────────────────
const MIN = 1.3; // scene units per minute: 231 min fills 300 units

function charger(p: number) {
	const m = minutes(p);
	return {
		scene: {
			entities: {
				...phone(p),
				pL: text(RX, 70, `charger: ${p} W`, { size: 20, anchor: 'start' }),
				tL: text(RX, 115, `shortest time: ${clock(m)}`, {
					size: 20,
					anchor: 'start',
					tone: 'result'
				}),
				tBar: rect(RX, 140, Math.max(2, m * MIN), 24, { tone: 'result', fill: 0.6, width: 1.5 }),
				tEq: text(RX, 205, `$t = 19.25 \\text{ Wh} \\div ${p} \\text{ W}$`, {
					size: 18,
					anchor: 'start'
				}),
				iL: text(RX, 270, 'current into the battery:', {
					size: 16,
					anchor: 'start',
					tone: 'muted'
				}),
				iEq: text(RX, 302, `$I = ${p} \\div 3.85 \\approx ${(p / VB).toFixed(1)}$ A`, {
					size: 18,
					anchor: 'start'
				})
			}
		},
		metrics: { Q: '18,000 C', E: '19.25 Wh', P: `${p} W`, t: clock(m) }
	};
}

const doneMetrics = { Q: '18,000 C', E: '19.25 Wh', P: '20 W', t: '≥ 58 min' };

const study: CaseStudyInput = {
	category: 'tech',
	uses: ['electrical-power', 'current', 'voltage'],
	lesson: {
		id: 'phone-battery',
		title: 'What 5000 mAh really means',
		summary:
			'Phone boxes boast about milliamp-hours. Find out what that number counts, how much energy is really in the battery, and the fastest a 20 W charger could ever fill it.',
		level: 'beginner',
		minutes: 6,
		version: 1,
		requires: [],
		metrics: [
			{ key: 'Q', label: 'Charge' },
			{ key: 'E', label: 'Energy' },
			{ key: 'P', label: 'Charger' },
			{ key: 't', label: 'Shortest charge' }
		],
		steps: [
			{
				short: 'A phone battery',
				chapter: 'problem',
				title: 'What do the numbers on a phone battery mean?',
				body: [
					'A phone’s box says its battery is <b>5000 mAh</b> and 3.85 V. Its charger says 20 W.',
					'What does 5000 mAh count? How much energy is in the battery, and what is the shortest time the charger could fill it in?'
				],
				changes: ['+ a phone and its charger', '+ what we know'],
				metrics: { Q: '?', E: '?', P: '20 W', t: '?' },
				scene: { entities: { ...phone(20), ...known() } }
			},
			{
				short: 'Which holds more?',
				chapter: 'predict',
				title: 'Bigger number, more energy?',
				body: ['Here are two batteries. A has the bigger mAh number; B has the bigger voltage.'],
				revealBody: [
					'<b>B</b>, by a lot: about 31 Wh against about 19 Wh. Voltage is the energy each coulomb carries, so the energy depends on the charge and the voltage together. The next two steps show how.'
				],
				changes: ['− what we know', '+ two batteries', '~ (after you answer) their energy'],
				metrics: { Q: '?', E: '?', P: '20 W', t: '?' },
				predict: {
					question: 'Which battery stores more energy?',
					choices: [
						{
							text: 'A: 5000 mAh is more than 4000 mAh',
							hint: 'mAh counts charge, not energy. Each coulomb from B carries twice the energy, because B has twice the voltage.'
						},
						{
							text: 'They are about the same: mAh tells you the size',
							hint: 'mAh says how much charge can flow, and voltage says how much energy each coulomb carries. You need both.'
						},
						{
							text: 'You can’t tell without the charger',
							hint: 'The charger only sets how fast the battery fills. What it holds depends on its charge and its voltage.'
						},
						{ text: 'B', correct: true }
					]
				},
				scene: { entities: { ...phone(20), ...two(false) } },
				live: ({ revealed }) =>
					revealed
						? {
								scene: { entities: { ...phone(20), ...two(true) } }
							}
						: {}
			},
			{
				short: 'mAh is charge',
				chapter: 'derive',
				title: 'Milliamp-hours count charge',
				body: [
					'<b>mAh</b> means milliamp-hours: current × time. 5000 mAh is the charge that flows if 5000 mA (5 A) runs for 1 hour, or 500 mA for 10 hours.',
					'From the current lesson, $Q = I \\times t$: $Q = 5 \\text{ A} \\times 3600 \\text{ s} =$ <b>18,000 C</b>. Amps × seconds gives coulombs, so one amp-hour is 3600 C.'
				],
				callout: {
					kind: 'concept',
					text: '“Milli” means a thousandth: 1 mA = 0.001 A, so 5000 mA = 5 A.'
				},
				changes: ['− the two batteries', '+ the charge worked out'],
				metrics: { Q: '18,000 C', E: '?', P: '20 W', t: '?' },
				scene: {
					entities: {
						...phone(20),
						calc: panel(
							RX,
							50,
							RW,
							[
								'5000 mAh = 5000 mA for 1 h',
								'= 5 A for 3600 s',
								'$Q = I \\times t = 5 \\times 3600$',
								'$Q = 18\\,000$ C'
							],
							{ title: 'Charge in the battery', size: 16, lineH: 34, highlight: 3 }
						),
						same: text(RX, 270, 'the same charge:', { size: 16, anchor: 'start', tone: 'muted' }),
						same2: text(RX, 302, '500 mA for 10 h, or 250 mA for 20 h', {
							size: 16,
							anchor: 'start'
						})
					}
				}
			},
			{
				short: 'Energy = V × Q',
				chapter: 'derive',
				title: 'Voltage turns charge into energy',
				body: [
					'Voltage is energy for each coulomb: 3.85 V means each coulomb carries 3.85 J. So $E = V \\times Q = 3.85 \\times 18\\,000 =$ <b>69,300 J</b>.',
					'Phone makers write this in watt-hours (Wh): $3.85 \\text{ V} \\times 5 \\text{ Ah} = 19.25$ Wh, which is $69\\,300 \\div 3600$. Battery B holds $7.7 \\times 4 = 30.8$ Wh.'
				],
				callout: {
					kind: 'insight',
					text: 'A battery’s voltage is a little higher when it is full and lower when it is nearly empty. 3.85 V is a typical middle value.'
				},
				changes: ['~ the working: energy instead of charge'],
				metrics: { Q: '18,000 C', E: '19.25 Wh', P: '20 W', t: '?' },
				scene: {
					entities: {
						...phone(20),
						calc: panel(
							RX,
							50,
							RW,
							[
								'$E = V \\times Q$',
								'$= 3.85 \\text{ V} \\times 18\\,000 \\text{ C}$',
								'$= 69\\,300$ J',
								'$69\\,300 \\div 3600 = 19.25$ Wh'
							],
							{ title: 'Energy in the battery', size: 16, lineH: 34, highlight: 2 }
						),
						same: text(RX, 270, 'or, in one go:', { size: 16, anchor: 'start', tone: 'muted' }),
						same2: text(RX, 302, '$3.85 \\text{ V} \\times 5 \\text{ Ah} = 19.25$ Wh', {
							size: 16,
							anchor: 'start'
						})
					}
				}
			},
			{
				short: 'Pick a charger',
				chapter: 'explore',
				title: 'More watts, less time',
				body: [
					'Drag the slider to pick a charger. Power is energy per second, so the shortest time is energy ÷ power: $t = E \\div P$.',
					'An old 5 W charger needs almost 4 hours. Double the power and the time halves.'
				],
				changes: ['− the working', '+ charger you choose', '+ the shortest time'],
				metrics: charger(20).metrics,
				interact: {
					kind: 'slider',
					controls: [
						{ key: 'p', label: 'Charger (W)', min: 5, max: 45, value: 20, snaps: CHARGERS }
					]
				},
				scene: charger(20).scene,
				live: (vars) => {
					const want = Number(vars.p) || 20;
					const p = CHARGERS.reduce((a, b) => (Math.abs(b - want) < Math.abs(a - want) ? b : a));
					return charger(p);
				}
			},
			{
				short: 'At least 58 minutes',
				chapter: 'derive',
				title: 'Why it takes longer in practice',
				body: [
					'With the 20 W charger: $t = E \\div P = 69\\,300 \\text{ J} \\div 20 \\text{ W} \\approx 3465$ s, about <b>58 minutes</b>. Check with current: $I = P \\div V = 20 \\div 3.85 \\approx 5.2$ A, and $5 \\text{ Ah} \\div 5.2 \\text{ A} \\approx 0.96$ h, the same.',
					'Real phones take longer. Some energy heats the charger, the cable and the battery, and near full the phone slows the charging to protect the battery.'
				],
				callout: {
					kind: 'warn',
					text: '58 minutes is the least it could ever take, not the real time. If only about 85% of the energy reaches the battery (a typical figure), the minimum is already 68 minutes, before any slowing near full.'
				},
				changes: ['− slider', '+ the time worked out two ways'],
				metrics: doneMetrics,
				scene: {
					entities: {
						...phone(20),
						calc: panel(
							RX,
							50,
							RW,
							[
								'$t = E \\div P = 69\\,300 \\div 20$',
								'$t \\approx 3465$ s $\\approx 58$ min',
								'check: $I = 20 \\div 3.85 \\approx 5.2$ A',
								'$t = 5 \\text{ Ah} \\div 5.2 \\text{ A} \\approx 0.96$ h'
							],
							{ title: 'With the 20 W charger', size: 16, lineH: 34, highlight: 1 }
						),
						loss: text(RX, 280, 'if 85% reaches the battery: 68 min', {
							size: 16,
							anchor: 'start',
							tone: 'muted'
						})
					}
				}
			},
			{
				short: 'Recap',
				chapter: 'recap',
				title: 'Recap',
				body: [
					'<ul class="takeaways"><li>mAh counts charge: 5000 mAh = 5 A for 1 hour = 18,000 C.</li><li>Energy = voltage × charge: $3.85 \\times 18\\,000 = 69\\,300$ J = 19.25 Wh.</li><li>Compare batteries by Wh, not mAh: the voltage matters too.</li><li>Shortest charge = energy ÷ charger power: 19.25 Wh ÷ 20 W ≈ 58 min, and longer in practice.</li><li>Physics used: electrical power; current; voltage.</li></ul>'
				],
				callout: {
					kind: 'insight',
					text: 'If the phone uses about 1 W on average (a typical mix of screen time and standby), 19.25 Wh lasts about 19 hours.'
				},
				changes: ['− the working', '+ the rules'],
				metrics: doneMetrics,
				scene: {
					entities: {
						...phone(20),
						rules: panel(
							RX,
							60,
							RW,
							[
								'charge: $Q = I \\times t$ (mAh)',
								'energy: $E = V \\times Q$ (Wh)',
								'shortest charge: $t = E \\div P$'
							],
							{ title: 'Reading a battery', size: 16, lineH: 34 }
						)
					}
				}
			}
		]
	}
};

export default study;
