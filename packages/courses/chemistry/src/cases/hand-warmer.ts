import type { Entity, Tone } from '@dfs/engine';
import { card, circle, panel, rect, segment, text } from '@dfs/kit-math-2d';
import type { CaseStudyInput } from '../schema';

/*
 * Storyboard: curriculum/cases/hand-warmer.md
 * The packet, the nail and the iron powder are rects and circles; the
 * enthalpy diagram is level segments with labels, as in enthalpy-change.
 * The heat "rectangle" in step 6 has width 40 units per hour and height
 * 5 units per watt, so its area (the 148 kJ) stays the same as it reshapes.
 *
 * Numbers (python3, kit mass Fe 55.8): 20 ÷ 55.8 = 0.3584 mol; ΔH −1648 kJ
 * per 4 mol Fe (2 × −824.2) → 412 kJ per mol; 0.3584 × 412 = 147.7 ≈ 148 kJ.
 * O₂ taken 0.3584 × 3/4 × 32.0 = 8.6 g; iron oxide 28.6 g. Heat rate
 * 148 000 ÷ (h × 3600): 41, 21, 14, 10, 8.2, 6.9, 5.9, 5.1, 4.6, 4.1, 3.7,
 * 3.4 W for 1 … 12 h. 4Fe + 3O₂ → 2Fe₂O₃ balances (Fe 4, O 6).
 */

type Entities = Record<string, Entity>;

const HEAT = 148; // kJ from 20 g of iron
const EQ = '$\\ce{4Fe + 3O2 -> 2Fe2O3}$';

/** Heat rate in watts for the packet lasting `h` hours, 2 significant figures. */
const watts = (h: number) => ((HEAT * 1000) / (h * 3600)).toPrecision(2);

// ── The packet ──────────────────────────────────────────────────────────────
function packet(heatLabel = 'heat', heatTone: Tone = 'error'): Entities {
	const out: Entities = {
		pk: rect(60, 190, 220, 140, { tone: 'muted', fill: 0.18, width: 2 }),
		pkL: text(170, 245, 'hand warmer', { size: 20 }),
		heatL: text(170, 92, heatLabel, { size: 18, tone: heatTone })
	};
	for (let i = 0; i < 6; i++)
		out[`hole${i}`] = circle(95 + i * 30, 300, 4, { filled: true, tone: 'muted' });
	[120, 170, 220].forEach((x, i) => {
		out[`ha${i}`] = segment(x, 175, x, 120, { arrow: 'end', width: 3, tone: 'error' });
	});
	return out;
}

// ── Step 2: where the heat comes from ───────────────────────────────────────
function guess(revealed: boolean): Entities {
	if (!revealed)
		return {
			...packet('heat: ?', 'unknown'),
			ask: text(560, 220, 'Where does the heat come from?', { size: 20, tone: 'unknown', w: 380 })
		};
	return {
		...packet(),
		eq: text(560, 190, `${EQ} + heat`, { size: 24, tone: 'result', w: 420 }),
		eqL: text(560, 250, 'exothermic: heat out to the surroundings', { size: 17, w: 400 })
	};
}

// ── Step 3: nail and powder ─────────────────────────────────────────────────
function nailAndPowder(): Entities {
	const out: Entities = {
		nailH: rect(94, 130, 32, 8, { tone: 'muted', fill: 0.8, width: 2 }),
		nailS: rect(103, 138, 14, 140, { tone: 'muted', fill: 0.6, width: 2 }),
		nailL: text(110, 310, 'iron nail', { size: 17 }),
		nailT: text(110, 338, 'rusts over months', { size: 15, tone: 'muted' }),
		powL: text(320, 310, 'iron powder', { size: 17 }),
		powT: text(320, 338, 'rusts over hours', { size: 15, tone: 'muted' }),
		speed: panel(
			480,
			110,
			290,
			[
				'powder: more surface',
				'water and oxygen: both',
				'salt: speeds rusting',
				'tiny holes: steady air'
			],
			{ title: 'Speeding it up', size: 16 }
		)
	};
	// A hexagonal cluster of grains around (320, 200).
	let k = 0;
	for (let row = -3; row <= 3; row++) {
		const n = 7 - Math.abs(row);
		for (let j = 0; j < n; j++) {
			const x = 320 + (j - (n - 1) / 2) * 17;
			const y = 200 + row * 15;
			out[`g${k++}`] = circle(x, y, 7, { filled: true, tone: 'muted' });
		}
	}
	return out;
}

// ── Step 4: the enthalpy diagram ────────────────────────────────────────────
function diagram(): Entities {
	return {
		axis: segment(90, 400, 90, 70, { arrow: 'end', width: 2.5 }),
		axisL: text(104, 50, 'Enthalpy, H', { size: 16, tone: 'muted', anchor: 'start' }),
		rLv: segment(120, 130, 280, 130, { width: 4 }),
		rLvL: text(200, 106, '$\\ce{4Fe + 3O2}$', { size: 18 }),
		pLv: segment(240, 330, 400, 330, { width: 4 }),
		pLvL: text(320, 356, '$\\ce{2Fe2O3}$', { size: 18 }),
		guide: segment(280, 130, 460, 130, { width: 1.5, dashed: true, tone: 'muted' }),
		dhA: segment(440, 130, 440, 330, { arrow: 'end', width: 3, tone: 'result' }),
		dhAL: text(428, 230, 'ΔH = −1648 kJ', { size: 17, tone: 'result', anchor: 'end' }),
		heatOut: text(250, 400, 'heat out to the surroundings', { size: 15, tone: 'error' }),
		per: panel(
			480,
			100,
			290,
			['equation: 4 mol Fe', 'ΔH = −1648 kJ', 'per mol Fe: 1648 ÷ 4', '= 412 kJ out'],
			{ title: 'Per mole of iron', size: 17, highlight: 3 }
		)
	};
}

// ── Step 5: grams to kilojoules ─────────────────────────────────────────────
function method(): Entities {
	const xs = [130, 400, 670];
	const labels = ['20 g Fe', '0.358 mol Fe', `${HEAT} kJ`];
	const arrows = ['÷ 55.8', '× 412'];
	const tones: Tone[] = ['blue', 'blue', 'result'];
	const out: Entities = {};
	xs.forEach((x, i) => {
		out[`card${i}`] = card(x, 90, labels[i]!, { w: 170, h: 64, tone: tones[i], size: 18 });
	});
	for (let i = 0; i < 2; i++) {
		const x = (xs[i]! + xs[i + 1]!) / 2;
		out[`arr${i}`] = segment(x - 20, 90, x + 20, 90, { width: 2.5, arrow: 'end' });
		out[`arrL${i}`] = text(x, 44, arrows[i]!, { size: 16, tone: 'muted' });
	}
	out.work = panel(
		40,
		170,
		720,
		[
			'$n = 20 \\div 55.8 = 0.358$ mol',
			`heat $= 0.358 \\times 412 = ${HEAT}$ kJ`,
			'oxygen from the air: $0.358 \\times 3 \\div 4 \\times 32.0 = 8.6$ g',
			'so the used packet is heavier: about 28.6 g of iron oxide'
		],
		{ title: 'Working', size: 17, highlight: 1 }
	);
	return out;
}

// ── Step 6: the heat rectangle ──────────────────────────────────────────────
const X0 = 80;
const Y0 = 390;
const PER_H = 40; // scene units per hour
const PER_W = 5; // scene units per watt

function spread(h: number) {
	const p = (HEAT * 1000) / (h * 3600);
	const w = PER_H * h;
	const ht = PER_W * p;
	const e: Entities = {
		xAx: segment(X0, Y0, 590, Y0, { arrow: 'end', width: 2.5 }),
		xAxL: text(600, Y0, 'hours', { size: 15, tone: 'muted', anchor: 'start' }),
		yAx: segment(X0, Y0, X0, 60, { arrow: 'end', width: 2.5 }),
		yAxL: text(X0 + 10, 44, 'heat rate (W)', { size: 15, tone: 'muted', anchor: 'start' }),
		box: rect(X0, Y0 - ht, w, ht, { tone: 'error', fill: 0.35, width: 2 }),
		boxL: text(Math.max(X0 + w / 2, X0 + 50), Y0 - ht - 18, `${HEAT} kJ`, {
			size: 16,
			tone: 'error'
		}),
		rate: panel(600, 100, 170, [`${HEAT} kJ`, `÷ (${h} × 3600 s)`, `= ${watts(h)} W`], {
			title: 'Heat rate',
			size: 17,
			highlight: 2
		})
	};
	[0, 4, 8, 12].forEach((t) => {
		e[`tick${t}`] = text(X0 + PER_H * t, Y0 + 22, String(t), { size: 14, tone: 'muted' });
	});
	return {
		scene: { entities: e },
		metrics: { iron: '20 g', n: '0.358 mol', heat: `${HEAT} kJ`, power: `${watts(h)} W` }
	};
}

const START = { iron: '20 g', n: '?', heat: '?', power: '?' };
const WORKED = { iron: '20 g', n: '0.358 mol', heat: `${HEAT} kJ`, power: '?' };

const study: CaseStudyInput = {
	category: 'home',
	uses: ['exothermic-and-endothermic', 'enthalpy-change'],
	lesson: {
		id: 'hand-warmer',
		title: 'A hand warmer that runs on rust',
		summary:
			'Tear open a hand warmer and it stays warm for hours, with no battery and no flame. Inside, 20 g of iron is rusting on purpose. Work out how much heat it gives.',
		level: 'intermediate',
		minutes: 6,
		version: 1,
		requires: [],
		metrics: [
			{ key: 'iron', label: 'Iron' },
			{ key: 'n', label: 'Moles of Fe' },
			{ key: 'heat', label: 'Heat out' },
			{ key: 'power', label: 'Heat rate' }
		],
		steps: [
			{
				short: 'Warm gloves',
				chapter: 'problem',
				title: 'How much heat is inside one small packet?',
				body: [
					'A hand warmer comes sealed in an airtight wrapper. Tear the wrapper, shake the packet, and within minutes it is warm. A typical one stays warm for <b>about 8 hours</b>.',
					'Inside is about <b>20 g of iron powder</b>, with a little salt, water and charcoal. No battery, no flame. How much heat can 20 g of iron give out?'
				],
				changes: ['+ a hand warmer packet', '+ what is inside', '+ the question'],
				metrics: START,
				scene: {
					entities: {
						...packet(),
						inside: panel(
							330,
							90,
							440,
							[
								'iron powder: about 20 g',
								'salt and water (in vermiculite)',
								'charcoal',
								'air gets in through tiny holes',
								'heat out: ? kJ'
							],
							{ title: 'Inside the packet', size: 17, highlight: 4 }
						)
					}
				}
			},
			{
				short: 'Your guess',
				chapter: 'predict',
				title: 'Where does the heat come from?',
				body: ['The packet only warms up once air can reach it. Before you read on, make a guess.'],
				revealBody: [
					'<b>The iron is rusting.</b> Iron + oxygen from the air → iron oxide, and the reaction gives out heat: it is <b>exothermic</b>. The airtight wrapper keeps oxygen out until you want the heat.'
				],
				changes: ['− the panel', '~ (after you answer) the rusting equation appears'],
				metrics: START,
				predict: {
					question: 'Where does a hand warmer’s heat come from?',
					choices: [
						{
							text: 'Your hand warms it; the packet only keeps the heat in',
							hint: 'It warms up in your pocket, and even on a cold table. Something inside must be making heat.'
						},
						{ text: 'The iron is rusting: a reaction that gives out heat', correct: true },
						{
							text: 'The salt dissolving in the water',
							hint: 'Dissolving salt barely changes the temperature of water; if anything it cools it a tiny bit. And the packet needs air, not just water.'
						},
						{
							text: 'Heat stored in the packet at the factory',
							hint: 'It sits cold on a shelf for months and still works. The heat is made when air gets in, by a reaction.'
						}
					]
				},
				scene: { entities: guess(false) },
				live: ({ revealed }) => (revealed ? { scene: { entities: guess(true) } } : {})
			},
			{
				short: 'Rust on fast-forward',
				chapter: 'insight',
				title: 'Why this iron rusts in minutes, not months',
				body: [
					'From the rusting lesson: iron rusts only when it has <b>both water and oxygen</b>, and salt speeds it up. The packet gives the iron all three, on purpose.',
					'The iron is a fine <b>powder</b>, so far more of it touches the air than in a solid nail. The tiny holes let air in slowly, so the iron rusts over hours, not all at once.'
				],
				callout: {
					kind: 'concept',
					text: 'Vermiculite is a light, spongy mineral that holds the water. The charcoal holds water and air close to the iron.'
				},
				changes: ['− the equation', '+ nail and powder side by side', '+ what speeds it up'],
				metrics: START,
				scene: { entities: nailAndPowder() }
			},
			{
				short: 'The enthalpy change',
				chapter: 'derive',
				title: 'ΔH = −1648 kJ for the whole equation',
				body: [
					'The products, iron oxide, sit <b>lower</b> in enthalpy than the iron and oxygen. The difference leaves as heat, so ΔH is <b>negative</b>: −1648 kJ when 4 mol of iron rusts.',
					'The packet does not hold 4 mol of iron, so find the heat for one mole: 1648 ÷ 4 = <b>412 kJ</b> for every mole of iron.'
				],
				callout: {
					kind: 'warn',
					text: 'ΔH belongs to the equation exactly as written: here 4 mol of iron. Using 1648 kJ for each mole of iron would give four times too much heat. Divide by the number in front of the substance first.'
				},
				changes: ['− nail and powder', '+ enthalpy diagram', '+ heat per mole of iron'],
				metrics: START,
				scene: { entities: diagram() }
			},
			{
				short: '20 g of iron',
				chapter: 'derive',
				title: 'From grams of iron to kilojoules of heat',
				body: [
					'Moles of iron: $20 \\div 55.8 = $ <b>0.358 mol</b>. Each mole gives out 412 kJ, so the packet gives $0.358 \\times 412 \\approx$ <b>148 kJ</b> in all.',
					'The rust takes 8.6 g of oxygen out of the air, so a used packet ends up a little <b>heavier</b>, just like a rusty gate.'
				],
				callout: {
					kind: 'concept',
					text: '148 kJ is about enough to heat 1 litre of water from 20 °C to 55 °C, a warm bath for your hands.'
				},
				changes: ['− the enthalpy diagram', '+ grams → moles → heat', '+ the working'],
				metrics: WORKED,
				scene: { entities: method() }
			},
			{
				short: 'Fast or slow',
				chapter: 'explore',
				title: 'The same heat, spread over more or fewer hours',
				body: [
					'Drag the time the packet lasts. The total heat is always 148 kJ, but the <b>heat rate</b>, in watts (joules each second), changes a lot.',
					'Spread over 8 hours it is about <b>5 W</b>: gently warm. Release it all in 1 hour and it is 41 W, too hot to hold. That is why the holes are tiny.'
				],
				callout: {
					kind: 'insight',
					text: 'An iron gate gives out the same 412 kJ for every mole of iron that rusts. It just takes years, so the heat slips away and you never feel it.'
				},
				changes: ['− the cards and working', '+ hours slider', '+ the heat rectangle'],
				metrics: spread(8).metrics,
				interact: {
					kind: 'slider',
					controls: [{ key: 'hours', label: 'Hours it lasts', min: 1, max: 12, step: 1, value: 8 }]
				},
				scene: spread(8).scene,
				live: (v) => spread(Number(v.hours))
			},
			{
				short: 'Recap',
				chapter: 'recap',
				title: 'Recap',
				body: [
					`<ul class="takeaways"><li>A hand warmer is iron rusting on purpose: ${EQ} is <b>exothermic</b>, so heat flows out to your hands.</li><li>ΔH = −1648 kJ for 4 mol of iron, which is 412 kJ for each mole.</li><li>20 g of iron is 0.358 mol, so the packet gives out about 148 kJ.</li><li>Powder, salt and water make it fast; tiny air holes keep it slow enough: about 5 W for 8 hours.</li><li>Chemistry used: exothermic and endothermic reactions; enthalpy change.</li></ul>`
				],
				callout: {
					kind: 'tip',
					text: 'A used packet is safe to throw away with household rubbish. Never open one and eat or rub the powder; keep packets away from small children.'
				},
				changes: ['− the slider and rectangle', '+ the packet and the rules'],
				metrics: { ...WORKED, power: 'about 5 W' },
				scene: {
					entities: {
						...packet(),
						rules: panel(
							330,
							90,
							440,
							[
								'rusting is exothermic: ΔH < 0',
								'ΔH = −1648 kJ per 4 mol Fe',
								'20 g Fe = 0.358 mol → 148 kJ',
								'speed decides the heat rate, not the total'
							],
							{ title: 'Rules', size: 17 }
						)
					}
				}
			}
		]
	}
};

export default study;
