import type { Entity, Tone } from '@dfs/engine';
import { counter, panel, polygon, rect, segment, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/04-heat-and-matter/07-calorimetry.md
 * No physics kit yet: beakers, cups, glasses, the tumbler and the calorimeter
 * are polygons and rects; each thermometer is a tube rect, a column segment
 * and a bulb counter (0–100 °C), as in thermal-equilibrium. The temperature
 * balance is a beam segment with mass blocks (height ∝ mass) and a pivot
 * polygon at the mix temperature; its ids (bm*) stay fixed so it slides.
 *
 * Numbers (checked with python3), c = 4200 J/(kg·°C), everything as water:
 * 200 g at 80 °C + 300 g at 20 °C → 44 °C; 30 240 J each way.
 * Balance: 100/150/200/300/450/600 g hot → 35/40/44/50/56/60 °C.
 * Chai: 150 g at 90 °C + 50 g at 10 °C → 70 °C; 12 600 J each way.
 * Ice: 300 g at 30 °C + 50 g ice → 14.35 °C (19 714 J); 50 g water at 0 °C → 25.71 °C.
 * Real tumbler at 42 °C: lost 31 920 J, gained 27 720 J, missing 4200 J.
 */

type Entities = Record<string, Entity>;

const C = 4200;
const L_MELT = 334_000;
const COLD_M = 300; // g
const HOT_T = 80;
const COLD_T = 20;

/** Mix temperature of hot mass m (g) at 80 °C with 300 g at 20 °C. */
const mixT = (m: number) => (m * HOT_T + COLD_M * COLD_T) / (m + COLD_M);
/** "44", "56", "14.4" */
const num = (v: number) => `${Number(v.toFixed(1))}`;
const degC = (T: number) => `${num(T)} °C`;
const fmtJ = (j: number) => `${Math.round(j).toLocaleString('en-US').replace(/,/g, ' ')} J`;

const balanceMetrics = (m: number) => {
	const T = mixT(m);
	const j = (m / 1000) * C * (HOT_T - T);
	return { mix: degC(T), lost: fmtJ(j), gained: fmtJ(j) };
};
const MAIN = balanceMetrics(200); // 44 °C, 30 240 J
const UNKNOWN = { mix: '?', lost: '?', gained: '?' };

// ── Thermometer (0–100 °C) ──────────────────────────────────────────────────
function thermometer(
	id: string,
	x: number,
	bulbY: number,
	T: number | null,
	len = 200,
	tone: Tone = 'error',
	result = false
): Entities {
	const top = bulbY - 10 - len;
	const zero = bulbY - 20;
	const colTop = zero - ((len - 30) * (T ?? 0)) / 100;
	return {
		[`${id}Tube`]: rect(x - 7, top, 14, len, { tone: 'muted', fill: 0, width: 2 }),
		[`${id}Col`]: segment(x, bulbY, x, colTop, { width: 6, tone }),
		[`${id}Bulb`]: counter(x, bulbY, { r: 11, tone }),
		[`${id}Read`]: text(x, top - 18, T === null ? '? °C' : degC(T), {
			size: 20,
			tone: T === null ? 'unknown' : result ? 'result' : tone
		})
	};
}

/** An open beaker from x0 to x1, bottom at y 380, water from level to the bottom. */
function beaker(id: string, x0: number, x1: number, top: number, level: number, tone: Tone) {
	return {
		[id]: polygon([x0, top, x0, 380, x1, 380, x1, top], { open: true, width: 4, tone: 'muted' }),
		[`${id}W`]: polygon([x0 + 3, level, x1 - 3, level, x1 - 3, 377, x0 + 3, 377], {
			tone,
			fill: 0.25,
			width: 0
		})
	};
}

// ── Steps 1–2: hot + cold → mix ─────────────────────────────────────────────
function pour(mix: number | null): Entities {
	return {
		...beaker('bA', 40, 180, 220, 250, 'error'),
		...thermometer('tA', 150, 350, 80, 180),
		lA: text(110, 405, '200 g', { size: 18 }),
		plus: text(205, 300, '+', { size: 34 }),
		...beaker('bB', 230, 370, 220, 230, 'blue'),
		...thermometer('tB', 340, 350, 20, 180, 'blue'),
		lB: text(300, 405, '300 g', { size: 18 }),
		arrow: segment(400, 300, 490, 300, { arrow: 'end', width: 3, tone: 'accent' }),
		arrowL: text(445, 272, 'pour together', { size: 15 }),
		...beaker('bC', 520, 760, 160, 215, 'teal'),
		...thermometer('tC', 720, 350, mix, 220, 'error', true),
		lC: text(620, 405, '500 g', { size: 18 })
	};
}

// ── Step 3 (and 8): the temperature balance ─────────────────────────────────
const BEAM_Y = 260;

function balance(m: number, x0 = 100, k = 6): Entities {
	const T = mixT(m);
	const at = (t: number) => x0 + k * t;
	const px = at(T);
	const hC = 0.15 * COLD_M;
	const hH = 0.15 * m;
	const xc = at(COLD_T);
	const xh = at(HOT_T);
	return {
		bmBeam: segment(at(0), BEAM_Y, at(100), BEAM_Y, { width: 5 }),
		bmGround: segment(at(0) - 20, 300, at(100) + 20, 300, { width: 2, tone: 'muted' }),
		bmPivot: polygon([px, BEAM_Y + 3, px - 18, 298, px + 18, 298], {
			tone: 'result',
			fill: 0.5,
			width: 2
		}),
		bmCold: rect(xc - 25, BEAM_Y - 3 - hC, 50, hC, { tone: 'blue', fill: 0.5, width: 2 }),
		bmHot: rect(xh - 25, BEAM_Y - 3 - hH, 50, hH, { tone: 'error', fill: 0.5, width: 2 }),
		bmColdM: text(xc - 33, BEAM_Y - 3 - hC / 2, `${COLD_M} g`, { size: 16, anchor: 'end' }),
		bmHotM: text(xh + 33, BEAM_Y - 3 - hH / 2, `${m} g`, { size: 16, anchor: 'start' }),
		bmColdT: text(xc, 282, `${COLD_T} °C`, { size: 15, tone: 'blue' }),
		bmHotT: text(xh, 282, `${HOT_T} °C`, { size: 15, tone: 'error' }),
		bmMix: text(px, 320, degC(T), { size: 18, tone: 'result' }),
		bmGuide: segment(px, BEAM_Y - 6, px, 140, { width: 1.5, dashed: true, tone: 'muted' }),
		bmUp: segment(xc, 140, px, 140, { arrow: 'end', width: 2.5, tone: 'accent' }),
		bmDown: segment(xh, 140, px, 140, { arrow: 'end', width: 2.5, tone: 'accent' }),
		bmUpL: text((px + xc) / 2, 118, `rises ${num(T - COLD_T)} °C`, { size: 15, tone: 'accent' }),
		bmDownL: text((px + xh) / 2, 118, `falls ${num(HOT_T - T)} °C`, {
			size: 15,
			tone: 'accent'
		}),
		bmEq: text(at(50), 380, `${m} g × ${num(HOT_T - T)} °C = ${COLD_M} g × ${num(T - COLD_T)} °C`, {
			size: 18
		})
	};
}

// ── Step 4: the working ─────────────────────────────────────────────────────
function working(): Entities {
	return {
		...beaker('bC', 40, 280, 170, 215, 'teal'),
		...thermometer('tC', 240, 350, mixT(200), 210, 'error', true),
		hot: text(160, 60, 'hot: 80 → 44 °C', { size: 17, tone: 'error' }),
		cold: text(160, 86, 'cold: 20 → 44 °C', { size: 17, tone: 'blue' }),
		work: panel(
			300,
			60,
			470,
			[
				'$0.2 \\times 4200 \\times (80 - T) = 0.3 \\times 4200 \\times (T - 20)$',
				'$200(80 - T) = 300(T - 20)$',
				'$16\\,000 - 200T = 300T - 6000$',
				'$22\\,000 = 500T$',
				'$T = 44$ °C',
				'Lost: $0.2 \\times 4200 \\times 36 = 30\\,240$ J',
				'Gained: $0.3 \\times 4200 \\times 24 = 30\\,240$ J'
			],
			{ title: 'Heat lost = heat gained', size: 16, highlight: 4 }
		)
	};
}

// ── Step 5: chai ────────────────────────────────────────────────────────────
const TEA = { m: 150, T: 90 };
const MILK = { m: 50, T: 10 };
const CHAI_T = (TEA.m * TEA.T + MILK.m * MILK.T) / (TEA.m + MILK.m); // 70
const TEA_J = (TEA.m / 1000) * C * (TEA.T - CHAI_T); // 12 600

function chai(revealed: boolean): Entities {
	const out: Entities = {
		tea: polygon([50, 230, 60, 330, 170, 330, 180, 230], { open: true, width: 3 }),
		teaH: polygon([178, 250, 205, 256, 205, 294, 174, 304], { open: true, width: 3 }),
		teaW: polygon([53, 250, 177, 250, 168, 327, 62, 327], { tone: 'accent', fill: 0.4, width: 0 }),
		teaL1: text(115, 355, '150 g of tea', { size: 16 }),
		teaL2: text(115, 378, 'at 90 °C', { size: 16, bold: false }),
		jug: polygon([255, 240, 262, 330, 328, 330, 335, 240], { open: true, width: 3 }),
		jugS: segment(255, 240, 243, 228, { width: 3 }),
		jugW: polygon([258, 262, 332, 262, 326, 327, 264, 327], {
			tone: 'muted',
			fill: 0.2,
			width: 0
		}),
		jugL1: text(295, 355, '50 g of milk', { size: 16 }),
		jugL2: text(295, 378, 'at 10 °C', { size: 16, bold: false }),
		arrow: segment(360, 290, 410, 290, { arrow: 'end', width: 3, tone: 'accent' }),
		mug: polygon([430, 210, 440, 330, 540, 330, 550, 210], { open: true, width: 3 }),
		mugW: polygon([433, 235, 547, 235, 539, 327, 441, 327], {
			tone: 'accent',
			fill: 0.25,
			width: 0
		}),
		mugL: text(490, 355, '200 g of chai', { size: 16 }),
		...thermometer('tM', 515, 305, revealed ? CHAI_T : null, 170, 'error', true)
	};
	if (revealed)
		out.check = panel(565, 190, 210, [`Tea lost: ${fmtJ(TEA_J)}`, `Milk gained: ${fmtJ(TEA_J)}`], {
			size: 16
		});
	return out;
}

// ── Step 6: ice or ice-cold water ───────────────────────────────────────────
const DRINK = { m: 0.3, T: 30 };
const ICE = 0.05;
const MELT_J = ICE * L_MELT; // 16 700 J
const ICE_T = (DRINK.m * C * DRINK.T - MELT_J) / (DRINK.m * C + ICE * C); // 14.35 °C
const ICE_J = DRINK.m * C * (DRINK.T - ICE_T); // 19 714 J
const WATER_T = (DRINK.m * DRINK.T) / (DRINK.m + ICE); // 25.71 °C

function glass(id: string, x0: number, level: number): Entities {
	const side = (y: number) => (15 * (y - 150)) / 220;
	const x1 = x0 + 160;
	return {
		[id]: polygon([x0, 150, x0 + 15, 370, x1 - 15, 370, x1, 150], { open: true, width: 3 }),
		[`${id}W`]: polygon(
			[x0 + 3 + side(level), level, x1 - 3 - side(level), level, x1 - 17, 367, x0 + 17, 367],
			{ tone: 'accent', fill: 0.3, width: 0 }
		)
	};
}

function drinks(revealed: boolean): Entities {
	const out: Entities = {
		...glass('gI', 110, 190),
		...thermometer('tI', 138, 345, revealed ? ICE_T : null, 200, 'blue', true),
		gIL1: text(190, 392, '300 g at 30 °C', { size: 16 }),
		gIL2: text(190, 414, '+ 50 g of ice at 0 °C', { size: 16, bold: false }),
		...glass('gW', 530, 190),
		...thermometer('tW', 558, 345, revealed ? WATER_T : null, 200, 'blue', true),
		gWL1: text(610, 392, '300 g at 30 °C', { size: 16 }),
		gWL2: text(610, 414, '+ 50 g of water at 0 °C', { size: 16, bold: false })
	};
	if (revealed) {
		out.meltL1 = text(400, 240, fmtJ(MELT_J), { size: 17, tone: 'accent' });
		out.meltL2 = text(400, 264, 'to melt the ice', { size: 16, tone: 'accent', bold: false });
	} else {
		out.ice0 = rect(160, 178, 28, 28, { tone: 'blue', fill: 0.3, width: 2 });
		out.ice1 = rect(194, 183, 28, 28, { tone: 'blue', fill: 0.3, width: 2 });
		out.ice2 = rect(228, 178, 28, 28, { tone: 'blue', fill: 0.3, width: 2 });
	}
	return out;
}

// ── Step 7: real cups leak ──────────────────────────────────────────────────
const REAL_T = 42;
const REAL_LOST = 0.2 * C * (HOT_T - REAL_T); // 31 920 J
const REAL_GAINED = 0.3 * C * (REAL_T - COLD_T); // 27 720 J

function leaks(): Entities {
	return {
		tum: polygon([70, 170, 85, 360, 235, 360, 250, 170], { open: true, width: 4, tone: 'muted' }),
		tumW: polygon([74, 205, 246, 205, 236, 357, 84, 357], { tone: 'teal', fill: 0.25, width: 0 }),
		...thermometer('tT', 220, 330, REAL_T, 190),
		lk1: segment(76, 270, 34, 270, { arrow: 'end', width: 3, tone: 'error' }),
		lk2: segment(244, 290, 286, 290, { arrow: 'end', width: 3, tone: 'error' }),
		lk3: segment(120, 195, 120, 150, { arrow: 'end', width: 3, tone: 'error' }),
		lk4: segment(160, 195, 160, 150, { arrow: 'end', width: 3, tone: 'error' }),
		lkL: text(110, 122, 'energy escapes', { size: 16, tone: 'error' }),
		tumL: text(160, 390, 'steel tumbler: 42 °C', { size: 16 }),
		calL: rect(350, 180, 18, 180, { tone: 'muted', fill: 0.4, width: 2 }),
		calR: rect(492, 180, 18, 180, { tone: 'muted', fill: 0.4, width: 2 }),
		calB: rect(350, 345, 160, 15, { tone: 'muted', fill: 0.4, width: 2 }),
		calW: rect(368, 210, 124, 135, { tone: 'teal', fill: 0.25, width: 0 }),
		calLid: rect(342, 165, 176, 15, { tone: 'ink', fill: 0.5, width: 2 }),
		...thermometer('tK', 445, 320, 44, 200),
		calL1: text(430, 390, 'insulated, with a lid:', { size: 16 }),
		calL2: text(430, 413, 'close to 44 °C', { size: 16, bold: false }),
		check: panel(
			560,
			150,
			215,
			[`Hot lost: ${fmtJ(REAL_LOST)}`, `Cold gained: ${fmtJ(REAL_GAINED)}`, 'Missing: 4200 J'],
			{ size: 16, highlight: 2 }
		)
	};
}

// ── Step 8: recap ───────────────────────────────────────────────────────────
function recapScene(): Entities {
	return {
		...balance(200, 40, 4),
		rules: panel(
			470,
			100,
			300,
			[
				'Heat lost = heat gained',
				'$Q = mc\\Delta T$ for warming',
				'$Q = mL$ for melting',
				'Mix lands nearer the bigger mass'
			],
			{ title: 'Calorimetry', size: 16 }
		)
	};
}

const lesson: LessonInput = {
	id: 'calorimetry',
	title: 'Mixing hot and cold: calorimetry',
	summary:
		'Pour hot water into cold and you get something in between. Work out exactly where it lands, and why ice cools a drink far better than ice-cold water.',
	level: 'beginner',
	minutes: 9,
	version: 1,
	requires: ['specific-heat', 'latent-heat'],
	metrics: [
		{ key: 'mix', label: 'Mix temperature' },
		{ key: 'lost', label: 'Heat lost by hot' },
		{ key: 'gained', label: 'Heat gained by cold' }
	],
	goals: [
		{
			text: 'Predict that a mix lands between the two temperatures, closer to the bigger mass',
			step: 3
		},
		{
			text: 'Use heat lost by the hot = heat gained by the cold to work out a mix temperature',
			step: 4
		},
		{ text: 'Include the latent heat of melting when ice is added to a drink', step: 6 },
		{
			text: 'Explain why real mixes come out a little cooler, and how an insulated calorimeter helps',
			step: 7
		}
	],
	steps: [
		{
			short: 'Hot meets cold',
			chapter: 'problem',
			title: 'Mix hot and cold water. What temperature do you get?',
			body: [
				'You pour 200 g of hot water at 80 °C into 300 g of cold water at 20 °C, and stir. The hot water cools down, the cold water warms up, and soon all 500 g are at one temperature.',
				'What temperature is it? Two of your guesses are probably wrong, and the right answer comes from one idea about energy.'
			],
			changes: ['+ 200 g of water at 80 °C', '+ 300 g of water at 20 °C', '+ the mixture at ? °C'],
			metrics: UNKNOWN,
			scene: { entities: pour(null) }
		},
		{
			short: 'Make a guess',
			chapter: 'predict',
			title: 'Where does the mix land?',
			body: [
				'200 g at 80 °C and 300 g at 20 °C. Before working anything out, what do you expect the mix to read?'
			],
			revealBody: [
				'The mix settles at <b>44 °C</b>. It lands between 20 °C and 80 °C, and closer to 20 °C, because there is more cold water than hot.',
				'Temperatures never add when you mix. The hot water gives energy to the cold water until both are at the same temperature.'
			],
			changes: ['~ (after you answer) mixture’s thermometer: ? → 44 °C'],
			metrics: UNKNOWN,
			predict: {
				question: 'What temperature does the mix settle at?',
				choices: [
					{
						text: '100 °C: 80 + 20',
						hint: 'Adding the temperatures would make the mix hotter than the hot water. Energy only flows from the hot water to the cold, so the mix can’t be hotter than 80 °C.'
					},
					{
						text: '50 °C: halfway between',
						hint: 'Halfway would be right for equal amounts. Here there is more cold water (300 g) than hot (200 g).'
					},
					{ text: '44 °C: between, closer to 20 °C', correct: true },
					{
						text: '60 °C: between, closer to 80 °C',
						hint: 'Between, yes. But which water is there more of? The bigger mass pulls the mix closer to its own temperature.'
					}
				]
			},
			scene: { entities: pour(null) },
			live: ({ revealed }) =>
				revealed
					? { scene: { entities: pour(mixT(200)) }, metrics: { ...UNKNOWN, mix: MAIN.mix } }
					: {}
		},
		{
			short: 'The balance point',
			chapter: 'explore',
			title: 'The bigger mass pulls the mix its way',
			body: [
				'Think of the mix as a balance. Each block’s weight is its mass of water, and the pivot is the temperature where they balance. Change the mass of hot water and watch the pivot move.',
				'With more hot water, the mix lands <b>closer to 80 °C</b>. With less, closer to 20 °C. Equal masses, 300 g each, balance exactly halfway, at 50 °C.',
				'It balances when <b>mass × change</b> is the same on both sides: 200 g × 36 °C = 300 g × 24 °C = 7200.'
			],
			callout: {
				kind: 'insight',
				text: 'The mix always lands between the two starting temperatures, and closer to the one with more mass.'
			},
			changes: ['− beakers', '+ temperature balance', '+ slider for the hot mass'],
			metrics: MAIN,
			interact: {
				kind: 'slider',
				controls: [
					{
						key: 'm',
						label: 'Hot water (g)',
						min: 100,
						max: 600,
						step: 50,
						value: 200,
						snaps: [100, 150, 200, 300, 450, 600]
					}
				]
			},
			scene: { entities: balance(200) },
			live: (v) => {
				const m = Number(v.m);
				return { scene: { entities: balance(m) }, metrics: balanceMetrics(m) };
			}
		},
		{
			short: 'Lost = gained',
			chapter: 'derive',
			title: 'Heat lost by the hot = heat gained by the cold',
			body: [
				'Energy is never made or destroyed. If no energy escapes, every joule the hot water loses is gained by the cold water: <b>heat lost by the hot = heat gained by the cold</b>.',
				'Call the mix temperature $T$. Using $Q = mc\\Delta T$, the hot water falls by $80 - T$ and the cold rises by $T - 20$. Set the two energies equal and solve: $T = 44$ °C.',
				'Check: the hot water lost 30 240 J and the cold water gained 30 240 J. Working out heat flows like this is called <b>calorimetry</b>.'
			],
			callout: {
				kind: 'tip',
				text: 'When water mixes with water, the 4200 is on both sides and cancels. That is why the balance in step 3 needed only the masses and the temperature changes.'
			},
			changes: ['− balance', '+ mixed beaker', '+ heat lost = heat gained working'],
			metrics: MAIN,
			scene: { entities: working() }
		},
		{
			short: 'Milk in your chai',
			chapter: 'technique',
			title: 'Cooling tea with milk',
			body: [
				'Your chai is too hot to drink: 150 g at 90 °C. You stir in 50 g of cold milk from the fridge, at 10 °C. Treat both as water. What temperature is the chai now?'
			],
			revealBody: [
				'<b>70 °C.</b> The tea fell 20 °C and the milk rose 60 °C. There is 3 times as much tea, so the milk’s change is 3 times as big: $150 \\times 20 = 50 \\times 60 = 3000$.',
				'In energy: the tea lost $0.15 \\times 4200 \\times 20 = 12\\,600$ J, and the milk gained $0.05 \\times 4200 \\times 60 = 12\\,600$ J.'
			],
			callout: {
				kind: 'tip',
				text: 'A shortcut for water with water: mix temperature = (mass × temperature + mass × temperature) ÷ total mass. Here, $(150 \\times 90 + 50 \\times 10) \\div 200 = 70$.'
			},
			changes: [
				'− panel and beaker',
				'+ tea, milk and the mixed chai',
				'~ (after you answer) 70 °C and the energy check'
			],
			metrics: UNKNOWN,
			interact: {
				kind: 'input',
				prompt: 'The chai settles at … °C.',
				answer: CHAI_T,
				tolerance: 0.5,
				hints: [
					{
						values: [50],
						text: 'That is halfway between 90 °C and 10 °C. But there is 3 times as much tea as milk, so the mix stays closer to 90 °C.'
					},
					{
						values: [100],
						text: 'Temperatures don’t add. The mix must land between 10 °C and 90 °C.'
					}
				],
				otherHint:
					'Set heat lost = heat gained: $150 \\times (90 - T) = 50 \\times (T - 10)$, and solve for $T$.'
			},
			scene: { entities: chai(false) },
			live: ({ revealed }) =>
				revealed
					? {
							scene: { entities: chai(true) },
							metrics: { mix: degC(CHAI_T), lost: fmtJ(TEA_J), gained: fmtJ(TEA_J) }
						}
					: {}
		},
		{
			short: 'Ice in a drink',
			chapter: 'predict',
			title: 'Ice or ice-cold water?',
			body: [
				'On a hot day you have two glasses of nimbu pani, 300 g each at 30 °C. Into one you drop 50 g of ice at 0 °C. Into the other you pour 50 g of ice-cold water, also at 0 °C. Which drink ends up colder?'
			],
			revealBody: [
				'The ice wins by far. Before it can warm up at all, the ice must <b>melt</b>, and that takes its latent heat out of the drink: $0.05 \\times 334\\,000 = 16\\,700$ J. Only then does the melted ice warm up like the cold water.',
				'Heat lost by the drink = heat to melt the ice + heat to warm the melted ice. Solving gives <b>14.4 °C</b>, against 25.7 °C with ice-cold water.'
			],
			changes: [
				'− tea, milk and chai',
				'+ two glasses: ice and ice-cold water',
				'~ (after you answer) 14.4 °C and 25.7 °C'
			],
			metrics: UNKNOWN,
			predict: {
				question: 'Which drink ends up colder?',
				choices: [
					{
						text: 'The same: both were at 0 °C',
						hint: 'Both start at 0 °C, but the ice must melt first. Melting takes 334 000 J for every kilogram, all taken from the drink.'
					},
					{ text: 'The one with ice', correct: true },
					{
						text: 'The one with ice-cold water: it mixes in faster',
						hint: 'Mixing faster only gets to the end sooner. Where it ends depends on energy, and melting the ice takes a lot of energy out of the drink.'
					}
				]
			},
			scene: { entities: drinks(false) },
			live: ({ revealed }) =>
				revealed
					? {
							scene: { entities: drinks(true) },
							metrics: { mix: degC(ICE_T), lost: fmtJ(ICE_J), gained: fmtJ(ICE_J) }
						}
					: {}
		},
		{
			short: 'Real cups leak',
			chapter: 'insight',
			title: 'Why a real mix comes out a little cooler',
			body: [
				'Try the 200 g + 300 g mix in an ordinary steel tumbler and the thermometer might read 42 °C instead of 44 °C. The hot water lost 31 920 J, but the cold water gained only 27 720 J.',
				'The missing 4200 J warmed the tumbler itself and escaped into the air. To get close to the worked-out answer, scientists use a <b>calorimeter</b>: an insulated cup with a lid, so very little energy escapes.'
			],
			callout: {
				kind: 'warn',
				text: 'Heat lost = heat gained is exactly true only when no energy escapes. In a real cup, some energy always warms the cup and the air, so a mix of hot and cold ends up a little cooler than you work out.'
			},
			changes: [
				'− glasses',
				'+ steel tumbler losing energy',
				'+ insulated calorimeter',
				'+ energy check'
			],
			metrics: { mix: degC(REAL_T), lost: fmtJ(REAL_LOST), gained: fmtJ(REAL_GAINED) },
			scene: { entities: leaks() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>When hot and cold mix, energy flows from hot to cold until both are at <b>one temperature</b>.</li><li>If no energy escapes, <b>heat lost by the hot = heat gained by the cold</b>.</li><li>The mix lands between the two temperatures, closer to the bigger mass. 200 g at 80 °C + 300 g at 20 °C → 44 °C.</li><li>Ice cools a drink much more than ice-cold water, because melting takes $Q = mL$ out of the drink first.</li><li>Real cups and air take some energy, so an insulated <b>calorimeter</b> with a lid gives the best results.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: how does the energy actually travel from hot to cold? Conduction, convection and radiation.'
			},
			changes: ['− tumbler and calorimeter', '+ temperature balance', '+ recap card'],
			metrics: MAIN,
			scene: { entities: recapScene() }
		}
	],
	quiz: [
		{
			kind: 'number',
			question:
				'100 g of water at 90 °C is mixed with 100 g of water at 30 °C. If no energy escapes, what temperature does the mix settle at, in °C?',
			answer: 60,
			unit: '°C',
			explain:
				'Equal masses of water meet halfway: the hot loses 30 °C and the cold gains 30 °C, so 60 °C.'
		},
		{
			kind: 'choice',
			question:
				'Why does an insulated cup with a lid give better results when you mix hot and cold water?',
			choices: [
				{ text: 'It makes the water heavier' },
				{ text: 'Less energy escapes to the cup and the air', correct: true },
				{ text: 'It makes the hot water hotter' },
				{ text: 'It stops the water mixing' }
			],
			explain: 'Then the heat lost by the hot water really does equal the heat gained by the cold.'
		}
	]
};

export default lesson;
