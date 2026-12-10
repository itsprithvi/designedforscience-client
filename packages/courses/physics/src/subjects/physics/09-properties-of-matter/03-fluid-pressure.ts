import type { Entity, Tone } from '@dfs/engine';
import {
	axes,
	circle,
	counter,
	panel,
	point,
	polygon,
	rect,
	segment,
	table,
	text,
	type Frame
} from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/09-properties-of-matter/03-fluid-pressure.md
 * No physics kit yet: tanks and vessels are open polygons with rect or
 * polygon water, the dam is a polygon, pressure arrows are segments whose
 * length is the pressure. Scales: dam 3 units/m (surface y 100, bed y 400);
 * tank 30 units/m (surface y 90); vessels 300 units/m; jar 1000 units/m;
 * sea 8 units/m (surface y 80).
 */

type Entities = Record<string, Entity>;

// ---- Physics ----
const G = 9.8;
const RHO_W = 1000;
const RHO_SEA = 1030;
const P_AIR = 101; // kPa
const rgh = (rho: number, h: number) => rho * G * h; // Pa
/** Whole number, with a thousands comma only from 10,000 up (as in the storyboard). */
const num = (v: number) => {
	const r = Math.round(v);
	return r >= 10000 ? r.toLocaleString('en-US') : String(r);
};
const tex = (v: number) => num(v).replace(',', '{,}');
const pa = (v: number) => `${num(v)} Pa`;
const kpa = (v: number) => `${Math.round(v)} kPa`;
const dens = (rho: number) => `${num(rho)} kg/m³`;

type Metrics = Record<string, string>;
const metricsOf = (h: string, rho: number, P = '?', total = '?'): Metrics => ({
	h,
	rho: dens(rho),
	P,
	total
});

// ---- Steps 1 and 6: the dam ----
const DAM_TOP = 100;
const DAM_BED = 400;
const DPM = 3; // units per metre
const damY = (h: number) => DAM_TOP + DPM * h;

function dam(): Entities {
	return {
		ground: segment(20, DAM_BED, 780, DAM_BED, { width: 3, tone: 'ink' }),
		lake: rect(30, DAM_TOP, 350, DAM_BED - DAM_TOP, { tone: 'blue', fill: 0.22, width: 0 }),
		wall: polygon([380, DAM_TOP, 410, DAM_TOP, 590, DAM_BED, 380, DAM_BED], {
			tone: 'muted',
			fill: 0.35
		}),
		d0: text(40, damY(0) + 14, '0 m', { size: 14, anchor: 'start', tone: 'muted' }),
		d50: text(40, damY(50), '50 m', { size: 14, anchor: 'start', tone: 'muted' }),
		d100: text(40, damY(100) - 14, '100 m', { size: 14, anchor: 'start', tone: 'muted' })
	};
}

function damQuestion(): Entities {
	return {
		...dam(),
		q25: text(350, damY(25), '?', { size: 26, tone: 'unknown' }),
		q50: text(350, damY(50), '?', { size: 26, tone: 'unknown' }),
		q100: text(350, damY(100) - 18, '?', { size: 26, tone: 'unknown' }),
		info: panel(600, 150, 175, ['water 100 m deep', 'top: 10 m thick', 'bottom: 70 m thick'], {
			title: 'The dam',
			lineH: 32,
			size: 15
		})
	};
}

const ARROW_K = 0.15; // scene units per kPa
function damArrows(): Entities {
	const out: Entities = { ...dam() };
	[20, 40, 60, 80].forEach((h, i) => {
		const p = rgh(RHO_W, h) / 1000;
		const y = damY(h);
		const tail = 378 - ARROW_K * p;
		out[`ar${i}`] = segment(tail, y, 377, y, { width: 3, arrow: 'end', tone: 'accent' });
		out[`arL${i}`] = text(tail - 8, y, kpa(p), { size: 14, anchor: 'end', tone: 'accent' });
	});
	const cx = 100;
	const cy = 230;
	out.cube = rect(cx - 10, cy - 10, 20, 20, { tone: 'ink', fill: 0.3 });
	(
		[
			[0, -1],
			[0, 1],
			[-1, 0],
			[1, 0]
		] as const
	).forEach(([dx, dy], i) => {
		out[`cu${i}`] = segment(cx + dx * 14, cy + dy * 14, cx + dx * 40, cy + dy * 40, {
			width: 2.5,
			arrow: 'end',
			tone: 'result'
		});
	});
	out.cuL1 = text(cx, 296, 'pushes equally', { size: 14, tone: 'result' });
	out.cuL2 = text(cx, 315, 'every way', { size: 14, tone: 'result' });
	out.info = panel(
		595,
		120,
		180,
		[
			'$P = 1000 \\times 9.8 \\times 100$',
			'$= 980$ kPa',
			'980,000 N on each m²',
			'the weight of 100 tonnes'
		],
		{ title: '100 m down', lineH: 32, size: 14, highlight: 1 }
	);
	return out;
}

// ---- Steps 2, 3, 8: tank with a column ----
const T_SURF = 90;
const TPM = 30; // units per metre
const COL_X = 215;

function tank(h: number, caption = true): Entities {
	const y = T_SURF + TPM * h;
	const out: Entities = {
		water: rect(42, T_SURF, 286, 300, { tone: 'blue', fill: 0.22, width: 0 }),
		tank: polygon([40, 70, 40, 392, 330, 392, 330, 70], { open: true, width: 3 })
	};
	if (h > 0) {
		out.col = rect(COL_X, T_SURF, 30, TPM * h, { tone: 'accent', fill: 0.3, dashed: true });
		out.patch = segment(COL_X - 6, y, COL_X + 36, y, { width: 5, tone: 'result' });
		out.dBr = segment(270, T_SURF + 2, 270, y, { width: 1.5, arrow: 'both' });
		out.dBrL = text(280, (T_SURF + y) / 2, `${h} m`, { size: 15, anchor: 'start' });
	}
	if (caption) out.cap = text(185, 418, 'column of water above 1 m²', { size: 15, tone: 'accent' });
	return out;
}

const GD: Frame = { x: 450, y: 80, w: 290, h: 260, xmin: 0, xmax: 10, ymin: 0, ymax: 100 };

function deeper(h: number) {
	const out: Entities = {
		...tank(h),
		gd: axes(GD, { xstep: 2, ystep: 20, xlabel: 'depth (m)', ylabel: 'pressure (kPa)' }),
		read: text(
			595,
			418,
			`${h} m down: ${Number((rgh(RHO_W, h) / 1000).toFixed(1))} kPa from the water`,
			{
				size: 17
			}
		)
	};
	for (let n = 0; n <= h; n++)
		out[`p${n}`] = point(GD, n, rgh(RHO_W, n) / 1000, { tone: 'accent', r: 6 });
	return {
		scene: { entities: out },
		metrics: metricsOf(`${h} m`, RHO_W, pa(rgh(RHO_W, h)))
	};
}

const derivation = () =>
	panel(
		400,
		50,
		370,
		[
			'volume $= A h$',
			'mass $= \\rho A h$',
			'weight $= \\rho A h g$',
			'$P = \\dfrac{\\rho A h g}{A} = \\rho g h$',
			'$1000 \\times 9.8 \\times 10 = 98{,}000$ Pa'
		],
		{ title: 'Liquid above an area $A$', lineH: 40, size: 18, highlight: 3 }
	);

// ---- Step 4: three vessels ----
const V_BOT = 380;
const V_SURF = 230;
const V_TOP = 200;
/** x of the vase's left/right wall at height y. */
const vaseL = (y: number) => 380 + (60 * (y - V_TOP)) / (V_BOT - V_TOP);
const vaseR = (y: number) => 560 - (60 * (y - V_TOP)) / (V_BOT - V_TOP);

function vessels(revealed: boolean): Entities {
	const p = revealed ? pa(rgh(RHO_W, 0.5)) : '? Pa';
	const tone: Tone = revealed ? 'result' : 'unknown';
	const out: Entities = {
		wA: rect(42, V_SURF, 196, V_BOT - V_SURF - 2, { tone: 'blue', fill: 0.22, width: 0 }),
		vA: polygon([40, V_TOP, 40, V_BOT, 240, V_BOT, 240, V_TOP], { open: true, width: 3 }),
		wB: rect(302, V_SURF, 26, V_BOT - V_SURF - 2, { tone: 'blue', fill: 0.22, width: 0 }),
		vB: polygon([300, V_TOP, 300, V_BOT, 330, V_BOT, 330, V_TOP], { open: true, width: 3 }),
		wC: polygon(
			[
				vaseL(V_SURF) + 2,
				V_SURF,
				vaseL(V_BOT) + 2,
				V_BOT - 2,
				vaseR(V_BOT) - 2,
				V_BOT - 2,
				vaseR(V_SURF) - 2,
				V_SURF
			],
			{ tone: 'blue', fill: 0.22, width: 0 }
		),
		vC: polygon(
			[vaseL(V_TOP), V_TOP, vaseL(V_BOT), V_BOT, vaseR(V_BOT), V_BOT, vaseR(V_TOP), V_TOP],
			{
				open: true,
				width: 3
			}
		),
		lA: text(140, 178, 'wide tank', { size: 15 }),
		lB: text(315, 178, 'thin tube', { size: 15 }),
		lC: text(470, 178, 'flared vase', { size: 15 }),
		dep: segment(600, V_SURF, 600, V_BOT, { width: 1.5, arrow: 'both' }),
		depL: text(612, 305, 'all 0.5 m deep', { size: 15, anchor: 'start' }),
		pA: text(140, 410, p, { size: 16, tone }),
		pB: text(315, 410, p, { size: 16, tone }),
		pC: text(470, 410, p, { size: 16, tone })
	};
	if (revealed)
		out.same = text(320, 110, 'Same depth, same pressure', { size: 20, tone: 'result' });
	return out;
}

// ---- Step 5: liquids ----
const LIQUIDS: { key: string; name: string; rho: number; tone: Tone }[] = [
	{ key: 'oil', name: 'cooking oil', rho: 920, tone: 'accent' },
	{ key: 'water', name: 'water', rho: 1000, tone: 'blue' },
	{ key: 'sea', name: 'sea water', rho: 1030, tone: 'teal' },
	{ key: 'mercury', name: 'mercury', rho: 13600, tone: 'muted' }
];

function liquids(key: string) {
	const i = Math.max(
		0,
		LIQUIDS.findIndex((l) => l.key === key)
	);
	const l = LIQUIDS[i]!;
	const p = rgh(l.rho, 0.2);
	return {
		scene: {
			entities: {
				liquid: rect(122, 170, 196, 220, { tone: l.tone, fill: 0.3, width: 0 }),
				jar: polygon([120, 150, 120, 392, 320, 392, 320, 150], { open: true, width: 3 }),
				sensor: circle(220, 370, 8, { tone: 'result', filled: true }),
				jBr: segment(345, 172, 345, 370, { width: 1.5, arrow: 'both' }),
				jBrL: text(353, 271, '20 cm', { size: 15, anchor: 'start' }),
				tbl: table(
					412,
					80,
					[
						['Liquid', 'Density', 'At 20 cm'],
						...LIQUIDS.map((x) => [x.name, dens(x.rho), pa(rgh(x.rho, 0.2))])
					],
					{ colW: [124, 120, 116], rowH: 42, header: true, size: 15, highlightRow: i + 1 }
				),
				work: text(585, 340, `$P = ${tex(l.rho)} \\times 9.8 \\times 0.2 = ${tex(p)}$ Pa`, {
					size: 18,
					w: 370
				})
			}
		},
		metrics: metricsOf('0.2 m', l.rho, pa(p))
	};
}

// ---- Step 7: the sea ----
const S_SURF = 80;
const SPM = 8;

function sea(h: number) {
	const water = rgh(RHO_SEA, h) / 1000;
	const total = P_AIR + water;
	const out: Entities = {
		airL: text(90, 50, 'air: 101 kPa', { size: 16, tone: 'muted' }),
		sea: rect(20, S_SURF, 360, 330, { tone: 'teal', fill: 0.22, width: 0 }),
		surf: segment(20, S_SURF, 380, S_SURF, { width: 2.5, tone: 'teal' }),
		diver: counter(220, S_SURF + SPM * h + (h === 0 ? -6 : 0), { style: 'person', r: 18 }),
		work: panel(
			410,
			100,
			360,
			[
				'air: $P_0 = 101$ kPa',
				`sea: $\\rho g h = 1030 \\times 9.8 \\times ${h} = ${Math.round(water)}$ kPa`,
				`total: $P_0 + \\rho g h = ${Math.round(total)}$ kPa`
			],
			{ title: `At ${h} m`, lineH: 40, size: 16, highlight: 2 }
		),
		atm: text(590, 300, 'every 10 m of sea adds', { size: 16 }),
		atm2: text(590, 324, 'about one atmosphere', { size: 16 })
	};
	for (let d = 10; d <= 40; d += 10) {
		const y = S_SURF + SPM * d;
		out[`sk${d}`] = segment(20, y, 34, y, { width: 2, tone: 'ink' });
		out[`sl${d}`] = text(40, y, `${d} m`, { size: 14, anchor: 'start', tone: 'muted' });
	}
	return {
		scene: { entities: out },
		metrics: metricsOf(`${h} m`, RHO_SEA, kpa(water), kpa(total))
	};
}

const lesson: LessonInput = {
	id: 'fluid-pressure',
	title: 'Pressure in liquids grows with depth',
	summary:
		'A dam wall is many times thicker at the bottom than at the top. The water explains why, and it doesn’t care how much of it there is.',
	level: 'intermediate',
	minutes: 9,
	version: 1,
	requires: ['pressure', 'mass-volume-density'],
	metrics: [
		{ key: 'h', label: 'Depth' },
		{ key: 'rho', label: 'Density' },
		{ key: 'P', label: 'Liquid pressure' },
		{ key: 'total', label: 'Total pressure' }
	],
	goals: [
		{ text: 'See that the pressure in a liquid grows steadily with depth', step: 2 },
		{ text: 'Derive $P = \\rho g h$ from the weight of the liquid above', step: 3 },
		{
			text: 'Know that the pressure depends on depth, not on the shape or amount of liquid',
			step: 4
		},
		{ text: 'Compare liquids by density', step: 5 },
		{ text: 'Add the air’s pressure: total pressure $P_0 + \\rho g h$', step: 7 }
	],
	steps: [
		{
			short: 'A dam',
			chapter: 'problem',
			title: 'Why is a dam so thick at the bottom?',
			body: [
				'A dam holds back a lake 100 m deep. Its concrete wall is only 10 m thick at the top, but <b>70 m thick at the bottom</b>.',
				'Engineers don’t waste concrete. The water must push much harder on the bottom of the wall than on the top. <b>How hard does the water push at each depth?</b>'
			],
			changes: ['+ lake and dam', '+ the question at three depths'],
			metrics: metricsOf('100 m', RHO_W),
			scene: { entities: damQuestion() }
		},
		{
			short: 'Go deeper',
			chapter: 'explore',
			title: 'Each metre adds the same pressure',
			body: [
				'Why does pressure grow with depth? Look at a patch of 1 m² under the water. It holds up the whole <b>column of water</b> above it.',
				'Each metre of the column is 1 m³ of water, which has a mass of 1000 kg and weighs $1000 \\times 9.8 = 9800$ N. So <b>each metre down adds 9800 Pa</b>. Drag the depth and watch the graph: a straight line.'
			],
			changes: [
				'− dam',
				'+ tank with a column above a 1 m² patch',
				'+ graph of pressure against depth',
				'+ depth slider'
			],
			metrics: deeper(3).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 'h', label: 'Depth (m)', min: 0, max: 10, step: 1, value: 3 }]
			},
			scene: deeper(3).scene,
			live: (v) => deeper(Math.round(Number(v.h)))
		},
		{
			short: 'The formula',
			chapter: 'derive',
			title: '$P = \\rho g h$',
			body: [
				'Now do it for any liquid and any patch. A column of area $A$ and height $h$ has volume $Ah$. Its mass is density × volume, $\\rho A h$, where $\\rho$ (the Greek letter rho) is the density. Its weight is $\\rho A h g$.',
				'Pressure is weight ÷ area, and the area <b>cancels</b>: $P = \\rho g h$. For water 10 m deep: $1000 \\times 9.8 \\times 10 = 98{,}000$ Pa, about 98 kPa.'
			],
			callout: {
				kind: 'tip',
				text: 'Units: $\\text{kg/m}^3 \\times \\text{m/s}^2 \\times \\text{m} = \\text{kg/(m s}^2)$. A newton is $\\text{kg m/s}^2$, so this is $\\text{N/m}^2$: pascals.'
			},
			changes: ['− graph and slider', '+ derivation of $P = \\rho g h$'],
			metrics: metricsOf('10 m', RHO_W, pa(rgh(RHO_W, 10))),
			scene: { entities: { ...tank(10), work: derivation() } }
		},
		{
			short: 'Shape or depth?',
			chapter: 'predict',
			title: 'Which bottom feels the biggest pressure?',
			body: [
				'Three vessels hold very different amounts of water: a wide tank, a thin tube, and a vase that is wider at the top. The water in each is 0.5 m deep. Which has the biggest pressure on its bottom?'
			],
			revealBody: [
				'All three have <b>the same pressure</b>: $1000 \\times 9.8 \\times 0.5 = 4900$ Pa. In $P = \\rho g h$ there is no area and no amount of water, only depth and density.',
				'The wide tank’s water is heavier, but it is spread over a bigger bottom. In the vase, the sloping walls hold up the extra water.'
			],
			changes: [
				'− tank',
				'+ three vessels, 0.5 m deep',
				'~ (after you answer) all three show 4900 Pa'
			],
			metrics: metricsOf('0.5 m', RHO_W),
			predict: {
				question: 'Which has the biggest pressure on its bottom?',
				choices: [
					{
						text: 'the wide tank: it holds the most water',
						hint: 'More water is heavier, but it also covers a bigger bottom. Weight ÷ area comes out the same.'
					},
					{
						text: 'the thin tube: the water is squeezed into a small space',
						hint: 'Water isn’t squeezed by a narrow tube. Work out $\\rho g h$ for each.'
					},
					{
						text: 'the vase: it is widest at the top, where the water presses down',
						hint: 'The sloping sides of the vase hold up the extra water. Only the depth above the bottom counts.'
					},
					{ text: 'all three are the same', correct: true }
				]
			},
			scene: { entities: vessels(false) },
			live: ({ revealed }) =>
				revealed
					? {
							scene: { entities: vessels(true) },
							metrics: metricsOf('0.5 m', RHO_W, pa(rgh(RHO_W, 0.5)))
						}
					: {}
		},
		{
			short: 'Other liquids',
			chapter: 'explore',
			title: 'A denser liquid presses harder',
			body: [
				'Fill the jar with different liquids and read the pressure 20 cm down. The depth is the same each time, so only the <b>density</b> changes the answer.',
				'Sea water is a little denser than fresh water, so it presses a little harder. Mercury, a liquid metal, is 13.6 times as dense as water, so 20 cm of mercury presses <b>13.6 times as hard</b>: 26,656 Pa.'
			],
			callout: {
				kind: 'concept',
				text: 'Double the density, double the pressure; double the depth, double the pressure. $P$ is proportional to both.'
			},
			changes: [
				'− the three vessels',
				'+ jar with a sensor 20 cm down',
				'+ table of four liquids',
				'+ liquid toggle'
			],
			metrics: liquids('water').metrics,
			interact: {
				kind: 'toggle',
				key: 'liquid',
				label: 'Liquid',
				value: 'water',
				options: [
					{ value: 'oil', label: 'Cooking oil' },
					{ value: 'water', label: 'Water' },
					{ value: 'sea', label: 'Sea water' },
					{ value: 'mercury', label: 'Mercury' }
				]
			},
			scene: liquids('water').scene,
			live: (v) => liquids(String(v.liquid))
		},
		{
			short: 'Back to the dam',
			chapter: 'insight',
			title: 'Water pushes sideways too',
			body: [
				'The pressure at a point in a liquid pushes <b>equally in every direction</b>: down, up and sideways. So water presses on a dam wall with $\\rho g h$ at every depth.',
				'At 20 m that is 196 kPa; at 80 m, four times as much. At the bottom, 100 m down, it is 980 kPa: every square metre of wall is pushed with 980,000 N, the weight of 100 tonnes. That is why the wall <b>grows thicker with depth</b>.'
			],
			callout: {
				kind: 'warn',
				text: 'Pressure in a liquid is not a downward push only. A hole in the side of a bucket spurts sideways, and the water under a floating boat pushes up on it.'
			},
			changes: [
				'− jar and table',
				'+ dam again, with pressure arrows on the wall',
				'+ a cube pushed every way'
			],
			metrics: metricsOf('100 m', RHO_W, '980 kPa'),
			scene: { entities: damArrows() }
		},
		{
			short: 'Diving in the sea',
			chapter: 'technique',
			title: 'Add the air above',
			body: [
				'Even at the surface there is pressure: the air above presses with about <b>101 kPa</b>, one atmosphere. Under water, the water’s pressure adds on top: total pressure $P = P_0 + \\rho g h$, where $P_0$ is the air’s pressure.',
				'Sea water is 1030 kg/m³, so each 10 m adds $1030 \\times 9.8 \\times 10 \\approx 101$ kPa, about one more atmosphere. At 20 m a diver feels 303 kPa, three atmospheres. Take the diver down and watch the total grow.'
			],
			callout: {
				kind: 'tip',
				text: 'A pressure gauge, like a tyre gauge, reads only the extra above the air, $\\rho g h$. This is called gauge pressure.'
			},
			changes: ['− dam', '+ sea and diver', '+ total-pressure working', '+ depth slider'],
			metrics: sea(20).metrics,
			interact: {
				kind: 'slider',
				controls: [
					{
						key: 'h',
						label: 'Depth (m)',
						min: 0,
						max: 40,
						step: 10,
						value: 20,
						snaps: [0, 10, 20, 30, 40]
					}
				]
			},
			scene: sea(20).scene,
			live: (v) => sea(Math.round(Number(v.h) / 10) * 10)
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>Pressure in a liquid comes from the <b>weight of the liquid above</b>.</li><li>$P = \\rho g h$: it grows in step with depth and with density. Water adds 9800 Pa every metre.</li><li>It depends on depth only, <b>not on the shape</b> or the amount of liquid.</li><li>At a point, it pushes <b>equally in every direction</b>, sideways and up too.</li><li>Total pressure = air pressure + liquid pressure: $P = P_0 + \\rho g h$, with $P_0 \\approx 101$ kPa.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: if water pushes up on things under it, what happens to a boat? Archimedes’ principle.'
			},
			changes: ['− sea and diver', '+ tank', '+ recap card'],
			metrics: metricsOf('10 m', RHO_W, pa(rgh(RHO_W, 10)), '199 kPa'),
			scene: {
				entities: {
					...tank(10, false),
					rules: panel(
						370,
						60,
						400,
						[
							'$P = \\rho g h$',
							'water: 9800 Pa per metre',
							'depth matters, not shape',
							'pushes equally every way',
							'total $= P_0 + \\rho g h$'
						],
						{ title: 'Rules', lineH: 40, size: 18 }
					)
				}
			}
		}
	],
	quiz: [
		{
			kind: 'choice',
			question:
				'Sea water adds about one atmosphere (101 kPa) for every 10 m of depth. The total pressure on a diver 10 m down is about…',
			choices: [
				{ text: 'one atmosphere' },
				{ text: 'two atmospheres', correct: true },
				{ text: 'ten atmospheres' },
				{ text: 'half an atmosphere' }
			],
			explain:
				'$P = P_0 + \\rho g h$: one atmosphere of air above the sea, plus about one more from 10 m of water.'
		},
		{
			kind: 'number',
			question:
				'What pressure does the water alone make 5 m below the surface of a fresh-water lake? Give your answer in kPa. ($\\rho = 1000$ kg/m³, $g = 9.8$ N/kg)',
			answer: 49,
			tolerance: 0.1,
			unit: 'kPa',
			explain: '$P = \\rho g h = 1000 \\times 9.8 \\times 5 = 49{,}000$ Pa = 49 kPa.'
		}
	]
};

export default lesson;
