import type { Entity, Tone } from '@dfs/engine';
import { circle, panel, polygon, rect, segment, text } from '@dfs/kit-math-2d';
import type { CaseStudyInput } from '../schema';

/*
 * Storyboard: curriculum/cases/hydroelectric-dam.md
 * No physics kit yet: the left half (x 30–410) is a dam seen from the side:
 * a lake polygon whose surface sits h metres above the pipe (1.3 scene units
 * per metre, pipe at y 388), a trapezoid dam wall, a thick pipe segment
 * through the dam's foot to a turbine house (rect + circle) and an outflow
 * arrow. A two-headed segment marks the height h. Changing h moves only the
 * lake surface and the dam's top. The right half (x 440–770) holds the
 * working and bars on fixed scales.
 *
 * Numbers (checked with python3): weight of 1000 kg = 9800 N; E_p = 1000 ×
 * 9.8 × 100 = 980 000 J each second → 980 kW. At 90%: 882 kW out, 98 kW
 * heat. A month: 882 × 24 × 30 = 635 040 kWh ÷ 300 = 2117 homes (about
 * 2,100). Slider h = 10…200 m: in 9.8h kW, out 8.82h kW (10 m → 88.2 kW,
 * 200 m → 1764 kW); first above 1000 kW at 120 m (1058.4; 110 m gives
 * 970.2). Three Gorges about 22 500 MW ÷ 0.882 MW = 25 510 times.
 */

type Entities = Record<string, Entity>;

const M = 1000; // kg of water each second
const G = 9.8;
const EFF = 0.9;
const PX = 1.3; // scene units per metre of height
const BASE = 388; // the pipe and turbine

const pin = (h: number) => (M * G * h) / 1000; // kW
const pout = (h: number) => EFF * pin(h);
/** 1764 → "1,764", 88.2 → "88.2" */
const fmt = (n: number) => {
	const r = Math.round(n * 10) / 10;
	const [a, b] = String(r).split('.');
	return a!.replace(/\B(?=(\d{3})+(?!\d))/g, ',') + (b ? `.${b}` : '');
};
const homes = (h: number) => Math.round((pout(h) * 24 * 30) / 300 / 100) * 100;

// ── The dam ─────────────────────────────────────────────────────────────────
function dam(h: number): Entities {
	const S = BASE - h * PX;
	return {
		flow: text(30, 40, '1 m³ of water (1000 kg) every second', { size: 16, anchor: 'start' }),
		lake: polygon([30, S, 200, S, 200, 400, 30, 400], { tone: 'blue', fill: 0.3, width: 1.5 }),
		wall: polygon([200, S - 12, 222, S - 12, 262, 400, 200, 400], {
			tone: 'muted',
			fill: 0.45,
			width: 2
		}),
		pipe: segment(200, BASE, 300, BASE, { width: 7, tone: 'blue' }),
		house: rect(300, 360, 80, 40, { tone: 'given', fill: 0.2, width: 2 }),
		turbine: circle(340, 380, 12, { tone: 'given', width: 2 }),
		out: segment(382, 392, 408, 392, { arrow: 'end', width: 2.5, tone: 'blue' }),
		ground: segment(30, 400, 410, 400, { width: 3, tone: 'muted' }),
		level: segment(222, S, 280, S, { width: 1.5, dashed: true, tone: 'muted' }),
		hArrow: segment(280, S + 2, 280, BASE - 2, { arrow: 'both', width: 2, tone: 'given' }),
		hL: text(290, Math.min(S - 16, 336), `$h$ = ${h} m`, {
			size: 17,
			anchor: 'start',
			tone: 'given'
		}),
		lakeL: text(115, 418, 'lake', { size: 15, tone: 'muted' }),
		wallL: text(231, 418, 'dam', { size: 15, tone: 'muted' }),
		houseL: text(340, 418, 'turbine', { size: 15, tone: 'muted' })
	};
}

const RX = 440;
const RW = 330;

const known = (): Entities => ({
	known: panel(
		RX,
		50,
		RW,
		[
			'water falls $h$ = 100 m',
			'flow: 1 m³ = 1000 kg every second',
			'machines: about 90% efficient',
			'electrical power: ?'
		],
		{ title: 'What we know', size: 16, lineH: 32, highlight: 3 }
	)
});

/** A labelled bar on a fixed scale: `scale` scene units per kW. */
function bar(id: string, y: number, kw: number, scale: number, label: string, tone: Tone) {
	return {
		[`${id}L`]: text(RX, y, label, { size: 16, anchor: 'start', tone }),
		[id]: rect(RX, y + 14, Math.max(2, kw * scale), 24, { tone, fill: 0.6, width: 1.5 })
	};
}

// ── Step 5: change the height ───────────────────────────────────────────────
const KW = 0.15; // scene units per kW: 1960 kW fills 294 units

function height(h: number) {
	return {
		scene: {
			entities: {
				...dam(h),
				...bar('pIn', 60, pin(h), KW, `power in: ${fmt(pin(h))} kW`, 'accent'),
				...bar('pOut', 140, pout(h), KW, `electricity: ${fmt(pout(h))} kW`, 'result'),
				mw: segment(RX + 1000 * KW, 150, RX + 1000 * KW, 182, {
					width: 1.5,
					dashed: true,
					tone: 'given'
				}),
				mwL: text(RX + 1000 * KW, 208, '1000 kW', { size: 15, tone: 'given' }),
				homesL: text(RX, 260, `enough for about ${fmt(homes(h))} homes`, {
					size: 18,
					anchor: 'start'
				}),
				homesN: text(RX, 296, '(each using 300 units a month)', {
					size: 15,
					anchor: 'start',
					tone: 'muted'
				})
			}
		},
		metrics: {
			h: `${h} m`,
			m: '1000 kg',
			Pin: `${fmt(pin(h))} kW`,
			Pout: `${fmt(pout(h))} kW`
		}
	};
}

const doneMetrics = { h: '100 m', m: '1000 kg', Pin: '980 kW', Pout: '882 kW' };

const study: CaseStudyInput = {
	category: 'energy',
	uses: ['potential-energy', 'power', 'efficiency'],
	lesson: {
		id: 'hydroelectric-dam',
		title: 'Power from falling water',
		summary:
			'A dam turns the energy of falling water into electricity. Work out how much power one cubic metre a second brings, and how much of it reaches the wires.',
		level: 'beginner',
		minutes: 6,
		version: 1,
		requires: [],
		metrics: [
			{ key: 'h', label: 'Height' },
			{ key: 'm', label: 'Each second' },
			{ key: 'Pin', label: 'Power in' },
			{ key: 'Pout', label: 'Electricity' }
		],
		steps: [
			{
				short: 'A dam',
				chapter: 'problem',
				title: 'How much electricity does the falling water make?',
				body: [
					'A dam holds back a lake. Water runs down a pipe and spins a <b>turbine</b> (a wheel with blades) joined to a generator. Here the water falls 100 m, and 1 m³ of it, 1000 kg, goes through every second.',
					'How much electrical power comes out?'
				],
				changes: ['+ the dam, lake and turbine', '+ what we know'],
				metrics: { h: '100 m', m: '1000 kg', Pin: '?', Pout: '?' },
				scene: { entities: { ...dam(100), ...known() } }
			},
			{
				short: 'Power in',
				chapter: 'predict',
				title: 'What does the water bring?',
				body: [
					'Every second, 1000 kg of water drops 100 m on its way to the turbine. Take $g = 9.8$ m/s².'
				],
				revealBody: [
					'<b>980 kW</b>: 1000 kg falling 100 m gives up 980,000 J, and that happens every second. The next step works it through.'
				],
				changes: ['+ the power in', '~ (after you answer) its value'],
				metrics: { h: '100 m', m: '1000 kg', Pin: '?', Pout: '?' },
				predict: {
					question: 'How much power does the falling water bring to the turbine?',
					choices: [
						{
							text: '100 kW: 1000 kg × 100 m',
							hint: 'Mass × height is not energy. Lifting or dropping something takes a force equal to its weight, $mg$, so you need $g$ = 9.8 m/s² too.'
						},
						{
							text: '980 W',
							hint: '980 J is what one kilogram gives up: $1 \\times 9.8 \\times 100$. But 1000 kg fall every second.'
						},
						{
							text: 'It depends on how the pipe bends',
							hint: '$E_p = mgh$ only asks how far the water drops, not the path it takes on the way.'
						},
						{ text: '980 kW', correct: true }
					]
				},
				scene: {
					entities: {
						...dam(100),
						...known(),
						in: text(RX, 270, 'power in: ? kW', { size: 18, anchor: 'start', tone: 'unknown' })
					}
				},
				live: ({ revealed }) =>
					revealed
						? {
								scene: {
									entities: {
										...dam(100),
										...known(),
										in: text(RX, 270, 'power in: 980 kW', {
											size: 18,
											anchor: 'start',
											tone: 'result'
										})
									}
								},
								metrics: { h: '100 m', m: '1000 kg', Pin: '980 kW', Pout: '?' }
							}
						: {}
			},
			{
				short: 'Energy each second',
				chapter: 'derive',
				title: 'From height to power',
				body: [
					'Each cubic metre of water has a weight of $mg = 1000 \\times 9.8 = 9800$ N. Falling 100 m, it gives up $E_p = mgh = 1000 \\times 9.8 \\times 100 = 980\\,000$ J.',
					'A new cubic metre falls every second. Power is energy per second: $P = E \\div t = 980\\,000 \\text{ J} \\div 1 \\text{ s} =$ <b>980,000 W = 980 kW</b>.'
				],
				callout: {
					kind: 'warn',
					text: 'Don’t add the water’s speed at the bottom as extra energy. The water speeds up because its potential energy turns into kinetic energy: it is the same 980,000 J, counted once.'
				},
				changes: ['− what we know', '+ the power worked out'],
				metrics: { h: '100 m', m: '1000 kg', Pin: '980 kW', Pout: '?' },
				scene: {
					entities: {
						...dam(100),
						calc: panel(
							RX,
							50,
							RW,
							[
								'mass each second: 1000 kg',
								'weight: $1000 \\times 9.8 = 9800$ N',
								'$E_p = mgh = 9800 \\times 100$',
								'$E_p = 980\\,000$ J every second',
								'$P = 980\\,000 \\text{ J} \\div 1 \\text{ s} = 980$ kW'
							],
							{ title: 'Each second', size: 16, lineH: 34, highlight: 4 }
						),
						units: text(RX, 290, 'units: J ÷ s = W', { size: 16, anchor: 'start', tone: 'muted' })
					}
				}
			},
			{
				short: '90% efficient',
				chapter: 'derive',
				title: 'What reaches the wires',
				body: [
					'Large water turbines and generators are some of the most efficient machines there are: about <b>90%</b> (a typical figure). Useful out = efficiency × total in: $0.90 \\times 980 =$ <b>882 kW</b> of electricity.',
					'The other 98 kW heats the turbine, the generator and the water, through friction and swirling water.'
				],
				callout: {
					kind: 'insight',
					text: 'Running all day for 30 days, 882 kW makes $882 \\times 24 \\times 30 = 635\\,040$ kWh: enough for about 2,100 homes that each use 300 units a month.'
				},
				changes: ['~ the working', '+ bars: in, electricity, heat'],
				metrics: doneMetrics,
				scene: {
					entities: {
						...dam(100),
						calc: panel(
							RX,
							40,
							RW,
							[
								'power in: 980 kW',
								'efficiency: 90% $= 0.90$',
								'electricity: $0.90 \\times 980 = 882$ kW',
								'heat: $980 - 882 = 98$ kW'
							],
							{ title: 'Turbine and generator', size: 16, lineH: 32, highlight: 2 }
						),
						...bar('in', 236, 980, 0.3, 'power in: 980 kW', 'accent'),
						...bar('elec', 300, 882, 0.3, 'electricity: 882 kW', 'result'),
						...bar('heat', 364, 98, 0.3, 'heat: 98 kW', 'muted')
					}
				}
			},
			{
				short: 'Raise the dam',
				chapter: 'explore',
				title: 'Change the height of the fall',
				body: [
					'Drag the slider to change how far the water falls. The flow stays at 1000 kg every second.',
					'Each second the water brings $mgh$, so the power grows in step with $h$: double the height, double the power. What height first gives more than 1000 kW of electricity?'
				],
				changes: ['− the working', '+ height you choose', '+ bars: power in, electricity'],
				metrics: height(100).metrics,
				interact: {
					kind: 'slider',
					controls: [{ key: 'h', label: 'Height (m)', min: 10, max: 200, step: 10, value: 100 }]
				},
				scene: height(100).scene,
				live: (vars) => {
					const h = Math.round((Number(vars.h) || 100) / 10) * 10;
					return height(Math.min(200, Math.max(10, h)));
				}
			},
			{
				short: 'Recap',
				chapter: 'recap',
				title: 'Recap',
				body: [
					'<ul class="takeaways"><li>Water falling a height $h$ gives up $E_p = mgh$: 1000 kg falling 100 m gives 980,000 J.</li><li>With 1000 kg every second, that is $P = E \\div t$ = 980 kW.</li><li>At 90% efficiency, 882 kW reaches the wires; 98 kW heats the machines and the water.</li><li>The power grows in step with the height and with the flow: 120 m is the first height on the slider above 1000 kW.</li><li>Physics used: potential energy; power; efficiency.</li></ul>'
				],
				callout: {
					kind: 'insight',
					text: 'Big dams pass hundreds of cubic metres every second. China’s Three Gorges Dam can make about 22,500 MW, over 25,000 times this example.'
				},
				changes: ['− the bars', '+ the rules'],
				metrics: doneMetrics,
				scene: {
					entities: {
						...dam(100),
						rules: panel(
							RX,
							60,
							RW,
							[
								'power in $= mgh$ every second',
								'electricity = efficiency × power in',
								'more height or more flow: more power'
							],
							{ title: 'Power from a dam', size: 16, lineH: 34 }
						)
					}
				}
			}
		]
	}
};

export default study;
