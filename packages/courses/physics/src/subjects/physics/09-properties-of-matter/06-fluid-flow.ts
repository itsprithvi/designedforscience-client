import type { Entity } from '@dfs/engine';
import { circle, panel, polygon, rect, segment, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/09-properties-of-matter/06-fluid-flow.md
 * No physics kit yet: pipes are open polygon walls with a pale polygon of
 * water, standing tubes are rect outlines with a water column, arrows are
 * segments. Scales: 40 scene units per cm (pipe diameter and length),
 * 40 units per m/s for arrows, 4 units per cm of water in the tubes.
 * Persistent ids: hose wallT / wallB / water / jet, slices sl1 / sl2,
 * venturi vT / vB / vW and tubes t0…t2.
 */

type Entities = Record<string, Entity>;

// ---- Physics ----
const HOSE_D = 2; // cm
const V1 = 1; // m/s in the hose
/** Speed in a nozzle d cm across (continuity). */
const vNozzle = (d: number) => V1 * (HOSE_D / d) ** 2;
/** Cross-section area in cm² of a pipe d cm across. */
const areaCm2 = (d: number) => Math.PI * (d / 2) ** 2;
const fmt = (v: number, dp = 2) => String(Number(v.toFixed(dp)));

const VW = 0.7; // venturi, wide part, m/s
const VN = VW * 4; // 2.8 m/s
const KE = (v: number) => Math.round(0.5 * 1000 * v * v); // J per m³
const DP = KE(VN) - KE(VW); // 3675 Pa
const H_WIDE = 50; // cm of water above the centre line
const H_NARROW = H_WIDE - (DP / (1000 * 9.8)) * 100; // 12.5 cm

const WIND = 40; // m/s
const ROOF_DP = Math.round(0.5 * 1.2 * WIND ** 2); // 960 Pa
const ROOF_A = 100; // m²
const ROOF_F = ROOF_DP * ROOF_A; // 96,000 N

// ---- Pipes ----
const PX = 40; // scene units per cm
/** Walls and water of a pipe whose half-height at x is given by `profile`. */
function pipe(ids: [string, string, string], cy: number, profile: [number, number][]): Entities {
	const top: number[] = [];
	const bottom: number[] = [];
	for (const [x, h] of profile) {
		top.push(x, cy - h);
		bottom.push(x, cy + h);
	}
	const back: number[] = [];
	for (let i = profile.length - 1; i >= 0; i--) back.push(profile[i]![0], cy + profile[i]![1]);
	return {
		[ids[2]]: polygon([...top, ...back], { tone: 'blue', fill: 0.22, width: 0 }),
		[ids[0]]: polygon(top, { open: true, width: 4, tone: 'ink' }),
		[ids[1]]: polygon(bottom, { open: true, width: 4, tone: 'ink' })
	};
}

// ---- Steps 1–4: hose and nozzle ----
const HY = 150; // centre line of the hose
const NOZ = { x0: 390, x1: 640 };

function hose(d: number): Entities {
	const hn = (PX * d) / 2;
	const out = pipe(['wallT', 'wallB', 'water'], HY, [
		[40, PX],
		[330, PX],
		[NOZ.x0, hn],
		[NOZ.x1, hn]
	]);
	// A falling jet of constant thickness from the nozzle.
	const k = 80 / 130 ** 2;
	const topEdge: number[] = [];
	const botEdge: number[] = [];
	for (let i = 0; i <= 13; i++) {
		const x = NOZ.x1 + 10 * i;
		topEdge.push(x, HY - hn + k * (x - NOZ.x1) ** 2);
	}
	for (let i = 13; i >= 0; i--) {
		const x = NOZ.x1 + 10 * i;
		botEdge.push(x, HY + hn + k * (x - NOZ.x1) ** 2);
	}
	out.jet = polygon([...topEdge, ...botEdge], { tone: 'blue', fill: 0.4, width: 1.5 });
	out.hoseL = text(185, 86, `hose: ${HOSE_D} cm across`, { size: 17 });
	out.nozL = text(515, 86, `nozzle: ${fmt(d)} cm across`, { size: 17 });
	return out;
}

/** Steps 1–2: speed arrows; the nozzle's is a "?" until revealed. */
function nozzleQuestion(revealed: boolean): Entities {
	return {
		...hose(1),
		a1: segment(110, HY, 110 + PX * V1, HY, { arrow: 'end', width: 4, tone: 'accent' }),
		v1L: text(130, 218, `${V1} m/s`, { size: 18, tone: 'accent' }),
		...(revealed
			? {
					a2: segment(430, HY, 430 + PX * vNozzle(1), HY, {
						arrow: 'end',
						width: 4,
						tone: 'result'
					}),
					v2L: text(515, 218, `${vNozzle(1)} m/s`, { size: 18, tone: 'result' })
				}
			: { q: text(515, 222, '? m/s', { size: 24, tone: 'unknown' }) })
	};
}

/** Steps 3–4: the water passing in 0.01 s in each part. */
function slices(d: number): Entities {
	const hn = (PX * d) / 2;
	const v = vNozzle(d);
	return {
		...hose(d),
		sl1: rect(100, HY - PX, PX * V1, 2 * PX, { tone: 'accent', fill: 0.5, width: 2 }),
		sl2: rect(420, HY - hn, PX * v, 2 * hn, { tone: 'accent', fill: 0.5, width: 2 }),
		v1L: text(130, 218, `${V1} m/s`, { size: 18, tone: 'accent' }),
		v2L: text(500, 218, `${fmt(v)} m/s`, { size: 18, tone: 'result' })
	};
}

function nozzleSlider(d: number) {
	return {
		scene: {
			entities: {
				...slices(d),
				read: text(
					400,
					300,
					`nozzle ${fmt(d)} cm: area ${fmt(areaCm2(d))} cm² instead of ${fmt(areaCm2(HOSE_D))} cm², so ${fmt(vNozzle(d))} m/s`,
					{ size: 17 }
				)
			}
		},
		metrics: { slow: `${V1} m/s`, fast: `${fmt(vNozzle(d))} m/s`, Q: '?', dP: '?' }
	};
}

// ---- Steps 5, 6, 8: wide–narrow–wide pipe with standing tubes ----
const VY = 320;
const TU = 4; // scene units per cm of water
const TUBES: { x: number; h: number }[] = [
	{ x: 90, h: PX },
	{ x: 240, h: PX / 2 },
	{ x: 375, h: PX }
];

function venturi(narrowShown: 'hidden' | 'shown'): Entities {
	const out = pipe(['vT', 'vB', 'vW'], VY, [
		[30, PX],
		[150, PX],
		[190, PX / 2],
		[290, PX / 2],
		[330, PX],
		[420, PX]
	]);
	TUBES.forEach((t, i) => {
		const top = VY - t.h;
		const narrow = i === 1;
		out[`t${i}`] = rect(t.x - 8, 90, 16, top - 90, { fill: 0, width: 2, tone: 'muted' });
		if (narrow && narrowShown === 'hidden') {
			out.q = text(t.x, 64, '?', { size: 32, tone: 'unknown' });
			return;
		}
		const h = narrow ? H_NARROW : H_WIDE;
		const level = VY - TU * h;
		out[`tw${i}`] = rect(t.x - 7, level, 14, top - level, { tone: 'blue', fill: 0.45, width: 0 });
		out[`tl${i}`] = text(t.x + 14, level, `${fmt(h, 1)} cm`, {
			size: 16,
			anchor: 'start',
			tone: narrow ? 'result' : 'ink'
		});
	});
	out.s0 = text(90, 385, `${VW} m/s`, { size: 16, tone: 'accent' });
	out.s1 = text(240, 385, `${fmt(VN, 1)} m/s`, { size: 16, tone: 'accent' });
	out.s2 = text(375, 385, `${VW} m/s`, { size: 16, tone: 'accent' });
	return out;
}

// ---- Step 7: a roof in a cyclone ----
function roof(): Entities {
	const out: Entities = {
		ground: segment(30, 380, 420, 380, { width: 4, tone: 'ink' }),
		walls: rect(80, 250, 260, 130, { tone: 'muted', fill: 0.1, width: 3 }),
		slab: rect(70, 236, 280, 14, { tone: 'ink', fill: 0.7, width: 2 }),
		windL: text(220, 106, `wind ${WIND} m/s`, { size: 18, tone: 'accent' }),
		lift: segment(210, 330, 210, 256, { arrow: 'end', width: 5, tone: 'error' }),
		liftL: text(226, 290, 'lift', { size: 18, tone: 'error', anchor: 'start' }),
		still: text(210, 356, 'still air', { size: 16, tone: 'muted' }),
		work: panel(
			450,
			110,
			320,
			[
				`$\\Delta P = \\tfrac12 \\times 1.2 \\times ${WIND}^2 = ${ROOF_DP}$ Pa`,
				'area $= 10 \\times 10 = 100$ m²',
				`$F = ${ROOF_DP} \\times ${ROOF_A} = 96{,}000$ N`,
				`the weight of about ${fmt(ROOF_F / 9.8 / 1000, 1)} tonnes`
			],
			{ title: 'Lift on the roof', lineH: 40, size: 17, highlight: 2 }
		)
	};
	[140, 170, 200].forEach((y, i) => {
		out[`w${i}`] = segment(40, y, 400, y, { arrow: 'end', width: 3, tone: 'accent' });
	});
	return out;
}

const lesson: LessonInput = {
	id: 'fluid-flow',
	title: 'Fluid flow: continuity and Bernoulli',
	summary:
		'Water creeps along a garden hose at 1 m/s, then shoots out of the nozzle four times as fast. Find out why, and why fast-moving water and air push less.',
	level: 'intermediate',
	minutes: 10,
	version: 1,
	requires: ['fluid-pressure', 'conservation-of-energy'],
	metrics: [
		{ key: 'slow', label: 'Slow speed' },
		{ key: 'fast', label: 'Fast speed' },
		{ key: 'Q', label: 'Flow' },
		{ key: 'dP', label: 'Pressure drop' }
	],
	goals: [
		{ text: 'Explain why water speeds up where a pipe gets narrower', step: 2 },
		{ text: 'Use the continuity equation $A_1 v_1 = A_2 v_2$', step: 4 },
		{ text: 'See that pressure is lower where a fluid flows faster', step: 5 },
		{ text: 'Get Bernoulli’s principle from conservation of energy', step: 6 },
		{ text: 'Use it to work out the lift on a roof in a storm', step: 7 }
	],
	steps: [
		{
			short: 'A hose and a nozzle',
			chapter: 'problem',
			title: 'How fast does the water leave the nozzle?',
			body: [
				'Water flows along a garden hose 2 cm across at 1 m/s. At the end you have fitted a nozzle only 1 cm across.',
				'The water that comes out shoots right across the garden. <b>How fast is it moving in the nozzle?</b>'
			],
			callout: {
				kind: 'concept',
				text: 'Liquids and gases both flow, so physicists call them both <b>fluids</b>. Everything in this lesson works for air as well as water.'
			},
			changes: ['+ hose, nozzle and jet', '+ 1 m/s in the hose', '+ the question'],
			metrics: { slow: '1 m/s', fast: '?', Q: '?', dP: '?' },
			scene: { entities: nozzleQuestion(false) }
		},
		{
			short: 'Your guess',
			chapter: 'predict',
			title: 'Half as wide: how fast?',
			body: [
				'The nozzle is half as wide as the hose. What speed does the water reach in the nozzle?'
			],
			revealBody: [
				'The water in the nozzle moves at <b>4 m/s</b>, four times as fast. Every second, the same volume of water that enters the hose must leave the nozzle; none can pile up.',
				'The nozzle is half as wide, but its opening is only a <b>quarter of the area</b>. To push the same volume through a quarter of the area, the water must go four times as fast.'
			],
			changes: ['~ (after you answer) 4 m/s arrow in the nozzle'],
			metrics: { slow: '1 m/s', fast: '?', Q: '?', dP: '?' },
			predict: {
				question: 'In the nozzle, half as wide as the hose, the water moves at…',
				choices: [
					{
						text: 'less than 1 m/s: the nozzle blocks it',
						hint: 'Water can’t pile up inside the hose. Whatever goes in each second must come out each second.'
					},
					{
						text: '2 m/s: half the width, twice the speed',
						hint: 'Halving the width halves the height and the depth of the opening. What does that do to its area?'
					},
					{ text: '4 m/s', correct: true },
					{
						text: '1 m/s: the tap decides the speed',
						hint: 'The same volume must get through a smaller hole each second. Can it do that at the same speed?'
					}
				]
			},
			scene: { entities: nozzleQuestion(false) },
			live: ({ revealed }) =>
				revealed
					? {
							scene: { entities: nozzleQuestion(true) },
							metrics: { slow: '1 m/s', fast: '4 m/s', Q: '?', dP: '?' }
						}
					: {}
		},
		{
			short: 'Change the nozzle',
			chapter: 'explore',
			title: 'The same volume every second',
			body: [
				'Change the nozzle’s width. The shaded slices show the water that passes in one hundredth of a second: in the hose, a slice 1 cm long.',
				'The two slices always hold the <b>same volume</b>. When the nozzle is narrow, its slice must be longer, so the water moves further each second: it goes faster. With no nozzle at all (2 cm), the speed stays 1 m/s.'
			],
			changes: ['− arrows', '+ the water passing in 0.01 s', '+ nozzle width slider'],
			metrics: nozzleSlider(1).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 'd', label: 'Nozzle width (cm)', min: 1, max: 2, step: 0.25, value: 1 }]
			},
			scene: nozzleSlider(1).scene,
			live: (v) => nozzleSlider(Math.min(2, Math.max(1, Number(v.d))))
		},
		{
			short: 'What flows in flows out',
			chapter: 'derive',
			title: 'Continuity: $A_1 v_1 = A_2 v_2$',
			body: [
				'Each second, water fills a cylinder as long as the distance it moves, $v$. Its volume is area × length, so the <b>volume per second</b> is $Q = Av$. In the hose: $\\pi \\times 0.01^2 \\times 1 = 0.000314$ m³ each second, about 0.31 litres.',
				'The same $Q$ must pass through the nozzle, so $A_1 v_1 = A_2 v_2$. This is the <b>continuity equation</b>. The nozzle’s area is a quarter of the hose’s, so its speed is four times bigger.'
			],
			callout: {
				kind: 'warn',
				text: 'Area grows with the diameter squared ($\\pi r^2$). Half the diameter gives a quarter of the area, not half, so the water goes four times as fast, not twice.'
			},
			changes: ['− slider', '+ continuity working', '+ cross-sections of hose and nozzle'],
			metrics: { slow: '1 m/s', fast: '4 m/s', Q: '0.31 L/s', dP: '?' },
			scene: {
				entities: {
					...slices(1),
					work: panel(
						40,
						255,
						400,
						[
							'volume each second $= A \\times v$',
							'$A_1 v_1 = A_2 v_2$',
							'$v_2 = v_1 \\times \\dfrac{A_1}{A_2} = 1 \\times 4 = 4$ m/s'
						],
						{ title: 'Continuity', lineH: 34, size: 18, highlight: 1 }
					),
					cs1: circle(540, 340, PX, { tone: 'blue', filled: true }),
					cs2: circle(700, 340, PX / 2, { tone: 'blue', filled: true }),
					cs1L: text(540, 404, `hose: ${fmt(areaCm2(2))} cm²`, { size: 16 }),
					cs2L: text(700, 404, `nozzle: ${fmt(areaCm2(1))} cm²`, { size: 16 })
				}
			}
		},
		{
			short: 'Where is it pushed?',
			chapter: 'predict',
			title: 'Fast water: more or less pressure?',
			body: [
				'Here water flows at 0.7 m/s through the wide parts of a pipe and 2.8 m/s through the narrow part (four times as fast, as before). Each glass tube shows the pressure under it: the harder the water pushes, the higher it climbs.',
				'In the wide parts the water stands 50 cm high. <b>How high does it stand above the narrow part?</b>'
			],
			revealBody: [
				'Only <b>12.5 cm</b>. Where the water flows fastest, its pressure is lowest. Back in the wide part it slows down again, and the pressure comes back.'
			],
			callout: {
				kind: 'warn',
				text: 'Water in a narrow pipe isn’t squeezed harder. It flows faster there, and <b>faster flow means lower pressure</b>.'
			},
			changes: [
				'− hose and working',
				'+ wide–narrow–wide pipe with three standing tubes',
				'~ (after you answer) water in the narrow tube: 12.5 cm'
			],
			metrics: { slow: '0.7 m/s', fast: '2.8 m/s', Q: '—', dP: '?' },
			predict: {
				question: 'Above the narrow part, the water in the tube stands…',
				choices: [
					{
						text: 'higher than 50 cm: the water is squeezed there',
						hint: 'The narrow part doesn’t squeeze the water: water hardly squashes at all. Think about what makes it speed up.'
					},
					{
						text: 'at 50 cm: the same water flows all the way',
						hint: 'The water speeds up as it enters the narrow part. Something must push it forwards to do that.'
					},
					{ text: 'lower than 50 cm', correct: true }
				]
			},
			scene: {
				entities: {
					...venturi('hidden'),
					note: text(610, 200, 'higher water = higher pressure', { size: 18 })
				}
			},
			live: ({ revealed }) =>
				revealed
					? {
							scene: {
								entities: {
									...venturi('shown'),
									note: text(610, 200, 'higher water = higher pressure', { size: 18 })
								}
							}
						}
					: {}
		},
		{
			short: 'Energy pays for speed',
			chapter: 'derive',
			title: 'Bernoulli: $P + \\tfrac12 \\rho v^2$ stays the same',
			body: [
				'Follow 1 m³ of water (1000 kg) into the narrow part. It speeds up, so its kinetic energy grows from 245 J to 3920 J. That energy must come from somewhere: the water behind <b>pushes it forwards harder</b> than the water ahead pushes it back.',
				'A pressure difference of 1 Pa does 1 J of work on each m³ it pushes along (Pa = N/m² = J/m³). So the pressure must drop by 3675 Pa: that is 0.375 m, or 37.5 cm, of water. 50 − 37.5 = 12.5 cm.',
				'Along a level pipe, pressure + kinetic energy per m³ stays the same: $P + \\tfrac12 \\rho v^2$ is constant, where $\\rho$ (rho) is the density. This is <b>Bernoulli’s principle</b>.'
			],
			callout: {
				kind: 'concept',
				text: 'We ignored friction in the water (next lesson) and kept the pipe level. If it climbs, add $\\rho g h$ too: $P + \\tfrac12 \\rho v^2 + \\rho g h$ stays the same.'
			},
			changes: ['− the note', '+ energy working', '+ Bernoulli’s principle'],
			metrics: { slow: '0.7 m/s', fast: '2.8 m/s', Q: '—', dP: `${DP} Pa` },
			scene: {
				entities: {
					...venturi('shown'),
					work: panel(
						440,
						70,
						340,
						[
							`at ${VW} m/s: $\\tfrac12 \\times 1000 \\times ${VW}^2 = ${KE(VW)}$ J`,
							`at ${fmt(VN, 1)} m/s: $\\tfrac12 \\times 1000 \\times ${fmt(VN, 1)}^2 = ${KE(VN)}$ J`,
							`gain: $${KE(VN)} - ${KE(VW)} = ${DP}$ J`,
							`so the pressure drops ${DP} Pa`,
							`$${DP} \\div (1000 \\times 9.8) = ${fmt(DP / 9800, 3)}$ m`
						],
						{ title: 'Kinetic energy of 1 m³ of water', lineH: 38, size: 16, highlight: 3 }
					),
					law: text(610, 360, '$P + \\tfrac12 \\rho v^2 = \\text{same}$', {
						size: 26,
						tone: 'result'
					})
				}
			}
		},
		{
			short: 'A roof in a cyclone',
			chapter: 'technique',
			title: 'How a storm lifts a roof',
			body: [
				'In a cyclone on the Odisha coast, wind races over a flat roof at 40 m/s (144 km/h). Inside the closed house the air is still. Air’s density is about 1.2 kg/m³.',
				'Bernoulli says the fast air above pushes down less than the still air inside pushes up: the difference is $\\tfrac12 \\times 1.2 \\times 40^2 = 960$ Pa. On a 10 m × 10 m roof that is a lift of <b>96,000 N</b>, enough to hold up about 9.8 tonnes.'
			],
			callout: {
				kind: 'tip',
				text: 'The same effect pulls you towards a fast train as it rushes past a platform. Stand behind the yellow line.'
			},
			changes: ['− pipe and tubes', '+ house, wind and lift', '+ working'],
			metrics: { slow: '0 m/s', fast: `${WIND} m/s`, Q: '—', dP: `${ROOF_DP} Pa` },
			scene: { entities: roof() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>The <b>volume per second</b> is $Q = Av$, and it is the same all along a pipe.</li><li><b>Continuity:</b> $A_1 v_1 = A_2 v_2$. Narrower pipe, faster flow.</li><li>Area goes with the diameter squared: half the width, four times the speed.</li><li><b>Bernoulli:</b> $P + \\tfrac12 \\rho v^2$ stays the same along a level pipe, so faster flow means lower pressure.</li><li>It comes from energy: the pressure difference does the work that speeds the fluid up.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: real fluids rub on themselves. Viscosity, and why falling things stop speeding up.'
			},
			changes: ['− house', '+ recap card'],
			metrics: { slow: '0.7 m/s', fast: '2.8 m/s', Q: '—', dP: `${DP} Pa` },
			scene: {
				entities: {
					...venturi('shown'),
					rules: panel(
						450,
						70,
						330,
						[
							'$Q = Av$ is the same all along',
							'$A_1 v_1 = A_2 v_2$: narrower, faster',
							'Half the width: 4 × the speed',
							'$P + \\tfrac12 \\rho v^2$ stays the same',
							'Faster flow, lower pressure'
						],
						{ title: 'Rules', lineH: 40, size: 17 }
					)
				}
			}
		}
	],
	quiz: [
		{
			kind: 'choice',
			question:
				'Hold two sheets of paper a few centimetres apart and blow hard between them. The sheets…',
			choices: [
				{ text: 'move towards each other', correct: true },
				{ text: 'fly apart' },
				{ text: 'stay exactly where they are' },
				{ text: 'both fold away from you' }
			],
			explain:
				'The fast-moving air between them has a lower pressure (Bernoulli), so the still air outside pushes the sheets together.'
		},
		{
			kind: 'number',
			question:
				'Water flows at 0.5 m/s in a pipe 6 cm across. The pipe narrows to 3 cm across. How fast does the water move in the narrow part?',
			answer: 2,
			unit: 'm/s',
			explain:
				'Half the width gives a quarter of the area, so by $A_1 v_1 = A_2 v_2$ the speed is 4 times bigger: $4 \\times 0.5 = 2$ m/s.'
		}
	]
};

export default lesson;
