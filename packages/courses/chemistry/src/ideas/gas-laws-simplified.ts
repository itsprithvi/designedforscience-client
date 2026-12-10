import type { Entity, Tone } from '@dfs/engine';
import { particleBox } from '@dfs/kit-chem-2d';
import { circle, counter, panel, polygon, rect, segment, text } from '@dfs/kit-math-2d';
import type { CaseStudyInput } from '../schema';

/*
 * Big idea: the gas laws (id gas-laws-simplified: the course has a gas-laws
 * lesson). The piston cylinder, the syringe and the hot-air balloon are
 * built from math-2d segments, rects, circles and polygons around chem-2d
 * particleBoxes (outline off inside the cylinder). Burst marks (three short
 * segments) show hits on a wall, as in the gas-laws lesson.
 *
 * Numbers (python3, ideal gas, 1 mol at 101 kPa = 1 atm):
 * V = 22.4 × T ÷ 273 dm³: 200 K 16.4, 250 K 20.5, 300 K 24.6, 350 K 28.7,
 * 400 K 32.8. Root-mean-square speed of N₂, √(3RT ÷ M), M = 0.028 kg/mol:
 * 200 K 422, 250 K 472, 300 K 517, 350 K 558, 400 K 597 m/s; 273 K 493,
 * 373 K 576 m/s.
 * Boyle at fixed T: 100 cm³ at 100 kPa → 50 cm³ 200 kPa → 25 cm³ 400 kPa.
 * Hot-air balloon: air 1.20 kg/m³ at 20 °C; at 100 °C and the same pressure
 * 1.20 × 293 ÷ 373 = 0.94 kg/m³; difference 0.26 kg per m³.
 * Cold/hot cylinders 150 and 205 tall: 150 × 373 ÷ 273 = 205 (to scale).
 * Wall hits, air at 20 °C, 1 atm: p ÷ √(2π m k T) = 2.9 × 10²³ per cm² per s.
 * Kelvin: 20 → 40 °C gives V × 313 ÷ 293 = V × 1.07; 300 K → 600 K doubles.
 */

type Entities = Record<string, Entity>;

function tag(id: string, x: number, y: number, w: number, words: string, tone: Tone = 'error') {
	return {
		[id]: rect(x, y, w, 34, { tone, fill: 0.12, width: 1.5 }),
		[`${id}T`]: text(x + w / 2, y + 17, words, { size: 16, tone, w: w - 10 })
	};
}

// ── A cylinder with a free piston ───────────────────────────────────────────
const FLOOR = 400;
function cylinder(
	id: string,
	x: number,
	w: number,
	h: number,
	o: { r?: number; seed?: number; tone?: Tone } = {}
): Entities {
	const top = FLOOR - h;
	return {
		[`${id}Lw`]: segment(x, 110, x, FLOOR, { width: 3 }),
		[`${id}Rw`]: segment(x + w, 110, x + w, FLOOR, { width: 3 }),
		[`${id}Fl`]: segment(x, FLOOR, x + w, FLOOR, { width: 3 }),
		[`${id}Gas`]: particleBox(x + 4, top + 4, w - 8, h - 8, {
			n: 12,
			r: o.r ?? 9,
			tone: o.tone ?? 'blue',
			heat: 2,
			arrows: true,
			outline: false,
			seed: o.seed ?? 3
		}),
		[`${id}P`]: rect(x + 3, top - 16, w - 6, 16, { tone: 'muted', fill: 0.6, width: 1.5 }),
		[`${id}Rod`]: segment(x + w / 2, top - 16, x + w / 2, top - 56, { width: 4, tone: 'muted' })
	};
}

// ── Burst marks on a wall ───────────────────────────────────────────────────
function burst(id: string, x: number, y: number, nx: number, ny: number): Entities {
	const out: Entities = {};
	[-0.6, 0, 0.6].forEach((t, i) => {
		const dx = nx - ny * t;
		const dy = ny + nx * t;
		const n = Math.hypot(dx, dy);
		out[`${id}${i}`] = segment(
			x + (4 * dx) / n,
			y + (4 * dy) / n,
			x + (15 * dx) / n,
			y + (15 * dy) / n,
			{ width: 2.5, tone: 'accent' }
		);
	});
	return out;
}

// ── Step 1 and 2: cold and hot ──────────────────────────────────────────────
function coldHot(truth: boolean): Entities {
	return {
		...cylinder('c', 90, 220, 150, { seed: 3 }),
		...cylinder('h', 490, 220, 205, { seed: 3, r: truth ? 9 : 17, tone: truth ? 'blue' : 'error' }),
		cL: text(200, 425, 'cold: 0 °C', { size: 18, tone: 'blue' }),
		hL: text(600, 425, 'hot: 100 °C', { size: 18, tone: truth ? 'blue' : 'error' }),
		...(truth
			? {
					...tag('myth', 220, 24, 360, 'what really happens: faster, not bigger', 'result'),
					cS: text(200, 95, 'N₂: about 490 m/s', { size: 16, tone: 'muted' }),
					hS: text(600, 95, 'N₂: about 580 m/s', { size: 16, tone: 'result' })
				}
			: {
					...tag('myth', 220, 24, 360, 'common idea: hot particles swell'),
					hQ: text(600, 95, 'particles bigger?', { size: 16, tone: 'error' })
				})
	};
}

// ── Step 3: pressure is hits ────────────────────────────────────────────────
function hits(): Entities {
	const out: Entities = {
		box: particleBox(60, 90, 300, 300, {
			n: 14,
			r: 9,
			heat: 2,
			arrows: true,
			lid: true,
			seed: 3
		})
	};
	const marks: [number, number, number, number][] = [
		[60, 160, -1, 0],
		[60, 310, -1, 0],
		[360, 220, 1, 0],
		[150, 90, 0, -1],
		[280, 90, 0, -1],
		[220, 390, 0, 1]
	];
	marks.forEach(([x, y, nx, ny], i) => Object.assign(out, burst(`hb${i}`, x, y, nx, ny)));
	out.why = panel(
		410,
		90,
		360,
		[
			'every hit pushes on the wall',
			'pressure = total push ÷ area',
			'hotter: faster particles',
			'harder hits, and more each second'
		],
		{ title: 'What pressure is', size: 17, highlight: 3 }
	);
	out.note = text(590, 330, 'a few times $10^{23}$ hits', { size: 17, tone: 'muted', w: 340 });
	out.note2 = text(590, 358, 'every second on each cm² (air, 20 °C)', {
		size: 17,
		tone: 'muted',
		w: 340
	});
	return out;
}

// ── Step 4: warm the piston (Charles) ───────────────────────────────────────
const volume = (T: number) => (22.4 * T) / 273;
const speed = (T: number) => Math.round(Math.sqrt((3 * 8.314 * T) / 0.028) / 10) * 10;
function charles(T: number) {
	const v = volume(T);
	const s = speed(T);
	return {
		scene: {
			entities: {
				...cylinder('c', 90, 220, v * 8, { seed: 3 }),
				cL: text(200, 425, `1 mol of $\\ce{N2}$ at ${T} K`, { size: 18, tone: 'blue' }),
				facts: panel(
					400,
					70,
					370,
					[
						`temperature: ${T} K (${T - 273} °C)`,
						`volume: ${v.toFixed(1)} dm³`,
						'pressure: 1 atm (piston free)',
						'particle size: unchanged'
					],
					{ title: 'Warm it at fixed pressure', size: 17, highlight: 1 }
				),
				spT: text(400, 268, 'typical speed of a nitrogen molecule', {
					size: 16,
					anchor: 'start',
					tone: 'muted'
				}),
				spB: rect(400, 285, s * 0.5, 28, { tone: 'accent', fill: 0.5, width: 1.5 }),
				spN: text(400 + s * 0.5 + 10, 299, `${s} m/s`, {
					size: 17,
					anchor: 'start',
					tone: 'accent'
				}),
				law: text(585, 370, '$V \\div T$ stays the same', { size: 19, tone: 'result' })
			}
		}
	};
}
const clampK = (v: unknown) => Math.max(200, Math.min(400, Math.round(Number(v) / 50) * 50));

// ── Step 5: squeeze the syringe (Boyle) ─────────────────────────────────────
function boyle(vol: number) {
	const w = vol * 3.6;
	const p = 10000 / vol;
	return {
		scene: {
			entities: {
				barrel: rect(50, 140, 400, 180, { fill: 0, width: 2.5 }),
				gas: particleBox(52, 142, w - 4, 176, {
					n: 14,
					r: 9,
					heat: 2,
					arrows: true,
					outline: false,
					seed: 7
				}),
				plunger: rect(50 + w, 146, 14, 168, { tone: 'muted', fill: 0.6, width: 1.5 }),
				rod: segment(64 + w, 230, 470, 230, { width: 5, tone: 'muted' }),
				volL: text(250, 110, `${vol} cm³ of gas, sealed, same temperature`, { size: 17, w: 400 }),
				facts: panel(
					500,
					140,
					270,
					[`volume: ${vol} cm³`, `pressure: ${p} kPa`, `$pV$ = ${p} × ${vol} = 10 000`],
					{ title: 'Boyle’s law', size: 17, highlight: 1 }
				),
				note: text(250, 370, 'less room: each wall is hit more often', { size: 17, w: 420 })
			}
		}
	};
}

// ── Step 6: a hot-air balloon ───────────────────────────────────────────────
function hotAir(): Entities {
	return {
		env: circle(130, 170, 95, { tone: 'error', filled: true }),
		skirt: polygon([75, 248, 185, 248, 160, 290, 100, 290], { tone: 'error', fill: 0.25 }),
		ropeL: segment(100, 290, 108, 340, { width: 1.5 }),
		ropeR: segment(160, 290, 152, 340, { width: 1.5 }),
		basket: rect(100, 340, 60, 40, { tone: 'muted', fill: 0.5, width: 1.5 }),
		envL: text(130, 170, '100 °C', { size: 20, tone: 'error' }),
		open: text(130, 410, 'open at the bottom', { size: 15, tone: 'muted' }),
		outT: text(380, 60, '1 m³ outside, 20 °C', { size: 17 }),
		out: particleBox(270, 80, 220, 220, {
			n: 20,
			r: 8,
			heat: 2,
			arrows: true,
			lid: true,
			seed: 41
		}),
		outL: text(380, 325, '1.20 kg', { size: 19 }),
		inT: text(650, 60, '1 m³ inside, 100 °C', { size: 17, tone: 'error' }),
		in: particleBox(540, 80, 220, 220, {
			n: 16,
			r: 8,
			tone: 'error',
			heat: 2,
			arrows: true,
			lid: true,
			seed: 41
		}),
		inL: text(650, 325, '0.94 kg', { size: 19, tone: 'error' }),
		lift: text(515, 385, 'about 0.26 kg of lift for every m³', { size: 19, tone: 'result', w: 460 })
	};
}

// ── Step 7: what it does not say ────────────────────────────────────────────
function notSay(): Entities {
	return {
		big: counter(140, 160, { r: 40, tone: 'error', crossed: true }),
		bigL: text(140, 235, 'swollen particle', { size: 17, tone: 'error' }),
		small: counter(330, 160, { r: 14, tone: 'blue' }),
		smallA: segment(350, 160, 400, 160, { arrow: 'end', width: 3, tone: 'accent' }),
		smallL: text(350, 235, 'same size, faster', { size: 17, tone: 'result' }),
		kelvin: panel(
			450,
			90,
			320,
			['20 °C → 40 °C', '$V \\times 313 \\div 293 = V \\times 1.07$', 'not $V \\times 2$'],
			{ title: 'Use kelvin', size: 17, highlight: 2 }
		),
		k2: text(400, 330, 'double the kelvin temperature to double the volume:', {
			size: 17,
			w: 620
		}),
		k3: text(400, 362, '300 K (27 °C) → 600 K (327 °C)', { size: 17, tone: 'result', w: 500 })
	};
}

const idea: CaseStudyInput = {
	category: 'ideas',
	uses: ['kinetic-theory', 'gas-laws'],
	lesson: {
		id: 'gas-laws-simplified',
		title: 'The gas laws: hot gas doesn’t swell, it speeds up',
		summary:
			'Leave a balloon in the sun and it grows. The particles inside stay exactly the same size: they move faster and hit the walls harder.',
		level: 'intermediate',
		minutes: 7,
		version: 1,
		requires: [],
		goals: [
			{ text: 'Say why a heated gas expands, in terms of particle speed', step: 2 },
			{ text: 'Explain gas pressure as particles hitting the walls', step: 3 },
			{ text: 'Use Charles’s law ($V \\propto T$, in kelvin) at fixed pressure', step: 4 },
			{ text: 'Use Boyle’s law ($pV$ constant) at fixed temperature', step: 5 }
		],
		metrics: [],
		steps: [
			{
				short: 'A swelling balloon',
				chapter: 'problem',
				title: 'Why does a heated gas take up more room?',
				body: [
					'Leave a sealed balloon in the sun, or warm a syringe of air with your hands, and the gas grows. Cool it in a fridge and it shrinks.',
					'A popular picture: heat makes the particles themselves swell, so they need more room. Here the same gas is shown cold and hot, with the hot particles drawn the way that picture imagines them.'
				],
				changes: ['+ a cold and a hot cylinder', '+ the common idea: swollen particles'],
				scene: { entities: coldHot(false) }
			},
			{
				short: 'Faster, not bigger',
				chapter: 'insight',
				title: 'What really happens',
				body: [
					'<b>Heating a gas makes its particles move faster, not grow: they hit the walls harder and more often, so the gas pushes out more.</b>',
					'If the walls can move, like a balloon or a free piston, the gas spreads until its push matches the push from outside again. A nitrogen molecule’s typical speed goes from about 490 m/s at 0 °C to about 580 m/s at 100 °C.'
				],
				callout: {
					kind: 'insight',
					text: 'Temperature measures the particles’ average energy of motion: hotter means faster. The particles themselves are the same size hot or cold.'
				},
				changes: ['~ hot particles back to their real size', '+ typical speeds'],
				scene: { entities: coldHot(true) }
			},
			{
				short: 'Pressure is hits',
				chapter: 'explore',
				title: 'Pressure is particles hitting the walls',
				body: [
					'Each particle that hits a wall gives it a tiny push. Gas pressure is the total push on each square metre of wall.',
					'Faster particles push harder at each hit, and they hit more often. That is why a hotter gas, in the same box, has a <b>higher pressure</b>.'
				],
				changes: [
					'− the cylinders',
					'+ a gas in a box, with hits on the walls',
					'+ what pressure is'
				],
				scene: { entities: hits() }
			},
			{
				short: 'Warm the piston',
				chapter: 'explore',
				title: 'Charles’s law: volume follows temperature',
				body: [
					'Drag the temperature. The piston is free, so the pressure stays at 1 atm. Faster particles push the piston up until the push balances again.',
					'Volume rises in step with the <b>kelvin</b> temperature: from 200 K to 400 K the volume doubles, 16.4 to 32.8 dm³. This is <b>Charles’s law</b>: at fixed pressure, $V \\propto T$. The particles never change size.'
				],
				changes: [
					'− the box',
					'+ slider: temperature',
					'~ piston rises and falls',
					'+ particle speed bar'
				],
				interact: {
					kind: 'slider',
					controls: [
						{ key: 'T', label: 'Temperature (K)', min: 200, max: 400, step: 50, value: 300 }
					]
				},
				scene: charles(300).scene,
				live: (v) => charles(clampK(v.T))
			},
			{
				short: 'Squeeze it',
				chapter: 'derive',
				title: 'Boyle’s law: squeeze it, it pushes back',
				body: [
					'Now keep the temperature fixed, so the particles keep the same speed, and squeeze a sealed syringe.',
					'Halve the volume and each part of the wall is hit twice as often: the pressure doubles. This is <b>Boyle’s law</b>: at fixed temperature, $pV$ stays the same. Here $pV$ = 10 000 kPa cm³ every time.'
				],
				changes: ['− the cylinder', '+ a syringe', '+ toggle: the volume'],
				interact: {
					kind: 'toggle',
					key: 'vol',
					label: 'Volume',
					value: '100',
					options: [
						{ value: '100', label: '100 cm³' },
						{ value: '50', label: '50 cm³' },
						{ value: '25', label: '25 cm³' }
					]
				},
				scene: boyle(100).scene,
				live: (v) => boyle([100, 50, 25].includes(Number(v.vol)) ? Number(v.vol) : 100)
			},
			{
				short: 'Hot-air balloon',
				chapter: 'explore',
				title: 'Where you meet it: a hot-air balloon',
				body: [
					'A hot-air balloon is open at the bottom, so the air inside stays at the same pressure as the air outside. Heating it to about 100 °C makes the particles faster, and some of them leave through the opening.',
					'By Charles’s law, a cubic metre at 100 °C holds $293 \\div 373$ = 0.79 of the air it held at 20 °C: <b>0.94 kg instead of 1.20 kg</b>. Each cubic metre of hot air gives about 0.26 kg of lift.'
				],
				callout: {
					kind: 'tip',
					text: 'That is why the envelope is so big: lifting a basket and passengers of several hundred kilograms needs thousands of cubic metres of hot air.'
				},
				changes: ['− the syringe', '+ a hot-air balloon', '+ 1 m³ of air outside and inside'],
				scene: { entities: hotAir() }
			},
			{
				short: 'What it doesn’t say',
				chapter: 'insight',
				title: 'What the gas laws do not say',
				body: [
					'Particles do not swell, melt or stretch when a gas is heated. What changes is <b>how fast they move</b>.',
					'The second trap is the temperature scale. The laws use kelvin, counted from absolute zero. Warming from 20 °C to 40 °C does not double the volume; it grows by only 7 %.'
				],
				callout: {
					kind: 'warn',
					text: 'Heated gas expands because its particles move faster, not because they get bigger. Always use kelvin ($T$ in K = °C + 273). And the laws are for gases that behave ideally: near condensing, or at very high pressure, real gases depart from them.'
				},
				changes: ['− the balloon', '+ the swollen particle, crossed out', '+ a kelvin check'],
				scene: { entities: notSay() }
			},
			{
				short: 'Recap',
				chapter: 'recap',
				title: 'Recap',
				body: [
					'<ul class="takeaways"><li>Heating a gas makes its particles <b>faster</b>, not bigger.</li><li>Pressure is the push of particles hitting the walls.</li><li>Charles’s law: at fixed pressure, volume ∝ kelvin temperature.</li><li>Boyle’s law: at fixed temperature, $pV$ stays the same: halve the volume, double the pressure.</li></ul>'
				],
				changes: ['− the kelvin check', '+ the cold and hot cylinders'],
				scene: { entities: coldHot(true) }
			}
		],
		quiz: [
			{
				kind: 'choice',
				question:
					'A sealed bottle of air is warmed from 20 °C to 60 °C. What happens to the air particles?',
				choices: [
					{ text: 'They swell to a bigger size' },
					{ text: 'They move faster on average', correct: true },
					{ text: 'They split into more particles' },
					{ text: 'They each get heavier' }
				],
				explain:
					'Temperature measures the particles’ average motion; heating speeds them up, so they hit the walls harder and more often, but their size and mass stay the same.'
			},
			{
				kind: 'choice',
				question:
					'A gas at 300 K (27 °C) is heated at fixed pressure until its volume doubles. What is its temperature now?',
				choices: [
					{ text: '54 °C' },
					{ text: '327 K' },
					{ text: '600 K, which is 327 °C', correct: true }
				],
				explain:
					'Charles’s law works in kelvin: doubling the volume at fixed pressure needs double the kelvin temperature, 300 K → 600 K.'
			},
			{
				kind: 'choice',
				question:
					'You squeeze a sealed syringe of gas to a third of its volume, keeping the temperature the same. What happens to the pressure?',
				choices: [
					{ text: 'It triples', correct: true },
					{ text: 'It stays the same, because the amount of gas is the same' },
					{ text: 'It rises by a third' }
				],
				explain:
					'By Boyle’s law $pV$ stays the same, so a third of the volume means three times the pressure: the same particles hit the walls three times as often.'
			}
		]
	}
};

export default idea;
