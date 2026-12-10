import type { Entity } from '@dfs/engine';
import { energyProfile, molecule } from '@dfs/kit-chem-2d';
import {
	axes,
	panel,
	plot,
	polygon,
	rect,
	sample,
	segment,
	sx,
	sy,
	table,
	text,
	type Frame
} from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/12-kinetics-and-equilibrium/12-haber-process.md
 * N2 + 3H2 ⇌ 2NH3 (N 2, H 6), ΔH = −92 kJ/mol; 4 gas molecules → 2.
 * Equilibrium % NH3 (standard data): rows 200–600 °C, columns 50, 100, 200, 300 atm (Larson–Dodge).
 * 450 °C, 200 atm: between 36.3 and 17.6 → roughly 25–30 %.
 * Rate shape e^(−Ea/RT), Ea = 50 kJ/mol, % of 600 °C: 0.3, 2.7, 12.9, 41.0, 100.
 * 28 t N2 = 1.0e6 mol → 2.0e6 mol NH3 × 17.0 = 34 t; heat 9.2e7 kJ.
 */

type Entities = Record<string, Entity>;

const EQ = '$\\ce{N2 + 3H2 <=> 2NH3}$';
const TS = [200, 300, 400, 500, 600];
const PS = [50, 100, 200, 300];
const YIELD: Record<number, number[]> = {
	50: [74.0, 39.5, 14.7, 5.6, 2.3],
	100: [81.5, 52.5, 25.2, 10.6, 4.5],
	200: [85.8, 62.8, 36.3, 17.6, 8.3],
	300: [89.0, 71.0, 47.0, 26.4, 13.8]
};
const nearest = (list: number[], v: number) =>
	list.reduce((a, b) => (Math.abs(b - v) < Math.abs(a - v) ? b : a), list[0]!);

// ── step 1 ──────────────────────────────────────────────────────────────────
function field(): Entities {
	return {
		soil: rect(40, 300, 220, 40, { tone: 'accent', fill: 0.35 }),
		crop: rect(40, 270, 220, 30, { tone: 'result', fill: 0.45 }),
		sack: rect(110, 170, 90, 90, { tone: 'muted', fill: 0.3 }),
		sackL: text(155, 360, 'urea fertiliser', { size: 15 }),
		eq: text(420, 90, EQ, { size: 24 }),
		dh: text(420, 140, 'ΔH = −92 kJ/mol', { size: 18 }),
		u1: text(640, 220, 'temperature: ?', { size: 18, tone: 'unknown' }),
		u2: text(640, 265, 'pressure: ?', { size: 18, tone: 'unknown' }),
		u3: text(640, 310, 'catalyst: ?', { size: 18, tone: 'unknown' }),
		air: text(400, 405, 'air: 78 % nitrogen, but plants can’t use it', {
			size: 15,
			tone: 'muted'
		})
	};
}

// ── step 2 ──────────────────────────────────────────────────────────────────
function hotCold(revealed: boolean) {
	const e: Entities = {
		eq: text(400, 70, EQ, { size: 24 }),
		fw: segment(150, 150, 330, 150, { width: 3, arrow: 'end', tone: 'result' }),
		fwL: text(240, 125, 'forward: gives out 92 kJ', { size: 16, tone: 'result' }),
		bk: segment(330, 220, 150, 220, { width: 3, arrow: 'end' }),
		bkL: text(240, 250, 'backward: takes in 92 kJ', { size: 16 }),
		q: text(600, 165, 'for the most $\\ce{NH3}$:', { size: 18, tone: 'unknown' }),
		q2: text(600, 205, 'hot or cold?', { size: 18, tone: 'unknown' })
	};
	if (revealed) {
		e.ans = text(400, 320, 'cold', { size: 26, tone: 'result' });
		e.num = text(400, 370, '300 °C: 63 %, 500 °C: 18 % (at 200 atm)', { size: 16 });
	}
	return {
		scene: { entities: e },
		metrics: {
			T: revealed ? 'lower is better for yield' : '?',
			p: '?',
			yield: revealed ? '63 % at 300 °C, 18 % at 500 °C' : '?'
		}
	};
}

// ── step 3 ──────────────────────────────────────────────────────────────────
function countMolecules(): Entities {
	return {
		n2: molecule(90, 130, 'nitrogen', { mode: 'ball', r: 16 }),
		h1: molecule(190, 100, 'hydrogen', { mode: 'ball', r: 16 }),
		h2: molecule(190, 170, 'hydrogen', { mode: 'ball', r: 16 }),
		h3: molecule(280, 135, 'hydrogen', { mode: 'ball', r: 16 }),
		lL: text(190, 240, '4 gas molecules', { size: 17 }),
		arr: segment(350, 140, 450, 140, { width: 3, arrow: 'end' }),
		a1: molecule(530, 130, 'ammonia', { mode: 'ball', r: 16 }),
		a2: molecule(660, 130, 'ammonia', { mode: 'ball', r: 16 }),
		rL: text(595, 240, '2 gas molecules', { size: 17, tone: 'result' }),
		work: panel(
			120,
			285,
			560,
			[
				'fewer molecules → lower pressure',
				'high pressure favours the right-hand side',
				'high pressure: more $\\ce{NH3}$'
			],
			{ size: 17, lineH: 40, highlight: 2 }
		)
	};
}

// ── step 4: yield map ───────────────────────────────────────────────────────
const Y: Frame = { x: 90, y: 80, w: 340, h: 270, xmin: 200, xmax: 600, ymin: 0, ymax: 100 };
const BASE = 360;

function yieldMap(tRaw: number, pRaw: number) {
	const t = nearest(TS, tRaw);
	const p = nearest(PS, pRaw);
	const ys = YIELD[p]!;
	const y = ys[TS.indexOf(t)]!;
	const pts: number[] = [];
	TS.forEach((tt, i) => pts.push(tt, ys[i]!));
	const h = y * 2.4;
	return {
		scene: {
			entities: {
				ax: axes(Y, {
					xstep: 100,
					ystep: 20,
					xlabel: 'temperature (°C)',
					ylabel: '% ammonia at equilibrium'
				}),
				cv: plot(Y, pts, { tone: 'blue', width: 2.5, dots: pts }),
				here: plot(Y, [t, y], { tone: 'result', dots: [t, y] }),
				base: segment(520, BASE, 640, BASE, { width: 2 }),
				bar: rect(545, BASE - h, 70, h, { tone: 'result', fill: 0.55 }),
				barV: text(580, BASE - h - 18, `${Math.round(y)} %`, { size: 18, tone: 'result' }),
				c1: text(700, 200, `${p} atm`, { size: 18 }),
				c2: text(700, 240, `${t} °C`, { size: 18 }),
				c3: text(580, 395, `${Math.round(y)} % ammonia`, { size: 17 })
			}
		},
		metrics: { T: `${t} °C`, p: `${p} atm`, yield: `${Math.round(y)} %` }
	};
}

// ── step 5: too slow ────────────────────────────────────────────────────────
const C: Frame = { x: 90, y: 80, w: 340, h: 270, xmin: 200, xmax: 600, ymin: 0, ymax: 100 };
const rate = (c: number) =>
	(100 * Math.exp(-50000 / 8.31 / (c + 273))) / Math.exp(-50000 / 8.31 / 873);

function tooSlow(): Entities {
	const pts: number[] = [];
	TS.forEach((tt, i) => pts.push(tt, YIELD[200]![i]!));
	return {
		band: polygon([400, 0, 500, 0, 500, 100, 400, 100], {
			frame: C,
			tone: 'result',
			fill: 0.12,
			width: 0
		}),
		ax: axes(C, { xstep: 100, ystep: 20, xlabel: 'temperature (°C)', ylabel: '% (200 atm)' }),
		yc: plot(C, pts, { tone: 'blue', width: 3 }),
		rc: plot(C, sample(C, rate, 80), { tone: 'accent', width: 3, dashed: true }),
		yL: text(sx(C, 250) + 10, sy(C, 80) - 18, 'yield', { size: 15, tone: 'blue', anchor: 'start' }),
		rL: text(sx(C, 545) - 10, sy(C, 92), 'rate, shape only', {
			size: 15,
			tone: 'accent',
			anchor: 'end'
		}),
		mid: segment(sx(C, 450), sy(C, 0), sx(C, 450), sy(C, 100), {
			width: 1.8,
			tone: 'result',
			dashed: true
		}),
		midL: text(sx(C, 450), 62, '450 °C: compromise', { size: 15, tone: 'result' }),
		work: panel(
			470,
			80,
			310,
			[
				'200 °C: 86 %, but very slow',
				'600 °C: fast, but 8 %',
				'450 °C: fast enough,',
				'roughly 25–30 %'
			],
			{ size: 17, lineH: 44, highlight: 3 }
		)
	};
}

// ── step 6: iron catalyst ───────────────────────────────────────────────────
const PX = 90;
const PY = 60;
const PW = 380;
const PH = 300;
const PMIN = -130;
const PMAX = 260;
const pY = (v: number) => PY + PH - ((v - PMIN) / (PMAX - PMIN)) * PH;

function ironCatalyst(): Entities {
	return {
		prof: energyProfile(PX, PY, PW, PH, {
			min: PMIN,
			max: PMAX,
			reactants: 0,
			products: -92,
			peak: 230,
			catalysed: 90,
			showDH: true,
			dhLabel: '−92'
		}),
		rL: text(PX + 0.09 * PW + 10, pY(0) + 20, '$\\ce{N2 + 3H2}$', { size: 15 }),
		pL: text(PX + 0.91 * PW - 20, pY(-92) + 20, '$\\ce{2NH3}$', { size: 15 }),
		k1: text(640, 120, 'solid: no catalyst', { size: 16 }),
		k2: text(640, 165, 'dashed: iron catalyst', { size: 16, tone: 'result' }),
		k3: text(640, 230, 'lower hill: faster', { size: 16 }),
		k4: text(640, 275, 'same ΔH, same yield', { size: 16 })
	};
}

// ── step 7: the loop ────────────────────────────────────────────────────────
function box(id: string, x: number, w: number, lines: string[], tone?: 'result'): Entities {
	const e: Entities = {
		[id]: rect(x, 100, w, 90, { tone: tone ?? 'muted', fill: 0.15 })
	};
	lines.forEach((l, i) => {
		e[`${id}T${i}`] = text(x + w / 2, 130 + i * 28, l, { size: 15 });
	});
	return e;
}

function loop(): Entities {
	return {
		...box('feed', 30, 130, ['N₂ + H₂', 'in']),
		a1: segment(165, 145, 200, 145, { width: 2.5, arrow: 'end' }),
		...box('comp', 205, 160, ['compressor', '200 atm']),
		a2: segment(370, 145, 405, 145, { width: 2.5, arrow: 'end' }),
		...box('conv', 410, 170, ['converter', 'iron, 450 °C']),
		a3: segment(585, 145, 620, 145, { width: 2.5, arrow: 'end' }),
		...box('cool', 625, 150, ['cooler', 'NH₃ condenses']),
		out: segment(740, 195, 740, 300, { width: 2.5, arrow: 'end', tone: 'result' }),
		outL: text(680, 325, 'liquid ammonia out', { size: 16, tone: 'result' }),
		r1: segment(660, 195, 660, 260, { width: 2.5, tone: 'blue' }),
		r2: segment(660, 260, 285, 260, { width: 2.5, tone: 'blue' }),
		r3: segment(285, 260, 285, 195, { width: 2.5, tone: 'blue', arrow: 'end' }),
		rL: text(470, 285, 'unreacted N₂ + H₂ recycled', { size: 16, tone: 'blue' }),
		sum: text(400, 390, 'about 15 % per pass → about 98 % overall', { size: 17 })
	};
}

// ── step 8: your turn ───────────────────────────────────────────────────────
function yourTurn(revealed: boolean) {
	const lines = revealed
		? [
				'$\\ce{N2 + 3H2 -> 2NH3}$',
				'$2.8 \\times 10^{7}$ g ÷ 28.0 = $1.0 \\times 10^{6}$ mol $\\ce{N2}$',
				'× 2 = $2.0 \\times 10^{6}$ mol $\\ce{NH3}$',
				'× 17.0 = $3.4 \\times 10^{7}$ g = 34 tonnes'
			]
		: [
				'$\\ce{N2 + 3H2 -> 2NH3}$',
				'28 tonnes of $\\ce{N2}$, all converted',
				'$\\ce{N2}$ = 28.0 g/mol, $\\ce{NH3}$ = 17.0 g/mol',
				'mass of $\\ce{NH3}$ = ? tonnes'
			];
	return {
		scene: {
			entities: {
				work: panel(40, 60, 460, lines, { title: 'Your turn', size: 17, lineH: 48, highlight: 3 }),
				tank: rect(570, 150, 160, 200, { tone: 'blue', fill: 0.2 }),
				tankTop: rect(590, 130, 120, 20, { tone: 'muted', fill: 0.5 }),
				tankL: text(650, 380, revealed ? '34 tonnes $\\ce{NH3}$' : '? tonnes $\\ce{NH3}$', {
					size: 18,
					tone: revealed ? 'result' : 'unknown'
				})
			}
		},
		metrics: { T: '450 °C', p: '200 atm', yield: revealed ? '34 tonnes from 28' : '?' }
	};
}

// ── step 9: recap ───────────────────────────────────────────────────────────
function recapScene(): Entities {
	return {
		eq: text(400, 55, `${EQ}  ΔH = −92 kJ/mol`, { size: 20 }),
		tab: table(
			40,
			100,
			[
				['condition', 'best yield', 'best rate', 'chosen'],
				['temperature', 'low', 'high', '450 °C'],
				['pressure', 'high', 'high', '200 atm (cost)'],
				['catalyst', 'no effect', 'iron', 'iron'],
				['ammonia', 'remove it', '—', 'condense, recycle gas']
			],
			{ colW: [150, 160, 150, 260], rowH: 54, size: 17, highlightRow: 1 }
		)
	};
}

const lesson: LessonInput = {
	id: 'haber-process',
	title: 'Making ammonia: the Haber process',
	summary:
		'Air is mostly nitrogen, yet crops starve for it. See how one reaction at 450 °C and 200 atm feeds half the world, and why those are not the conditions that give the most ammonia.',
	level: 'intermediate',
	minutes: 11,
	version: 1,
	requires: ['le-chatelier', 'catalysts'],
	metrics: [
		{ key: 'T', label: 'Temperature' },
		{ key: 'p', label: 'Pressure' },
		{ key: 'yield', label: 'NH₃ at equilibrium' }
	],
	goals: [
		{
			text: 'Use Le Chatelier to explain why low temperature and high pressure favour ammonia',
			step: 3
		},
		{ text: 'Read equilibrium yields at different temperatures and pressures', step: 4 },
		{ text: 'Explain why 450 °C, 200 atm and an iron catalyst are a compromise', step: 5 },
		{ text: 'Work out the mass of ammonia from a mass of nitrogen', step: 8 }
	],
	steps: [
		{
			short: 'Bread from air',
			chapter: 'problem',
			title: 'How do you turn air into fertiliser?',
			body: [
				'Crops need nitrogen, and the air is full of it. But the two atoms in $\\ce{N2}$ are held by a very strong triple bond, so plants can’t use it. Farmers spread fertilisers made from <b>ammonia</b>, $\\ce{NH3}$.',
				'Ammonia is made from nitrogen and hydrogen in a reversible reaction that gives out heat. To make as much as possible, as fast as possible, what temperature, pressure and catalyst should a factory use?'
			],
			callout: {
				kind: 'concept',
				text: 'Hydrogen comes from natural gas and steam; nitrogen comes from the air.'
			},
			changes: ['+ field and fertiliser', '+ the equation and ΔH', '+ three unknown conditions'],
			metrics: { T: '?', p: '?', yield: '?' },
			scene: { entities: field() }
		},
		{
			short: 'Hot or cold?',
			chapter: 'predict',
			title: 'Hot or cold for the most ammonia?',
			body: [
				'The forward reaction gives out heat. If you only cared about how much ammonia the equilibrium mixture holds, should the converter be hot or cold?'
			],
			revealBody: [
				'<b>Cold.</b> Le Chatelier: heating favours the direction that takes heat in, which here is the backward one. At 200 atm the mixture holds 63 % ammonia at 300 °C but only 18 % at 500 °C.'
			],
			changes: [
				'− field',
				'+ which direction gives out heat',
				'~ (after you answer) the yields appear'
			],
			metrics: hotCold(false).metrics,
			predict: {
				question: 'For the most ammonia at equilibrium, the converter should be…',
				choices: [
					{
						text: 'hot: heat makes reactions go further',
						hint: 'Heat makes reactions faster, not further. Which direction takes heat in?'
					},
					{ text: 'cold: the forward reaction gives out heat', correct: true },
					{
						text: 'it makes no difference to the amount',
						hint: 'Temperature is the one change that alters K itself.'
					}
				]
			},
			scene: hotCold(false).scene,
			live: ({ revealed }) => hotCold(revealed === true)
		},
		{
			short: 'Count molecules',
			chapter: 'derive',
			title: 'Four molecules become two',
			body: [
				'Count the gas molecules. On the left, 1 nitrogen + 3 hydrogen = <b>4</b>. On the right, <b>2</b> ammonia. Every time the forward reaction happens, the number of molecules halves.',
				'Squeeze the gases to a high pressure, and the equilibrium shifts to undo part of it, towards the side with fewer molecules. So <b>high pressure</b> gives more ammonia, and it also speeds the reaction up by crowding the molecules together.'
			],
			callout: {
				kind: 'tip',
				text: 'High pressure helps twice: a better yield and a faster rate. Its drawback is cost, not chemistry.'
			},
			changes: ['− arrows', '+ molecules on each side', '+ what pressure does'],
			metrics: { T: 'lower for yield', p: 'higher for yield', yield: '?' },
			scene: { entities: countMolecules() }
		},
		{
			short: 'Yield map',
			chapter: 'explore',
			title: 'Read the yield at any conditions',
			body: [
				'These are measured equilibrium yields. Drag the temperature and the pressure and read how much of the mixture is ammonia.',
				'Cold and high pressure win: 200 °C at 300 atm gives <b>89 %</b>. Hot and low pressure lose: 600 °C at 50 atm gives only 2 %. Every reading agrees with Le Chatelier.'
			],
			callout: {
				kind: 'insight',
				text: 'The real plant runs at about 450 °C and 200 atm, where the equilibrium mixture holds only about a quarter ammonia. Why choose that?'
			},
			changes: ['− molecules', '+ yield graph and bar', '+ sliders: temperature and pressure'],
			metrics: yieldMap(400, 200).metrics,
			interact: {
				kind: 'slider',
				controls: [
					{ key: 't', label: 'Temperature (°C)', min: 200, max: 600, step: 100, value: 400 },
					{ key: 'p', label: 'Pressure (atm)', min: 50, max: 300, value: 200, snaps: PS }
				]
			},
			scene: yieldMap(400, 200).scene,
			live: (v) => yieldMap(Number(v.t), Number(v.p))
		},
		{
			short: 'Too slow',
			chapter: 'insight',
			title: 'The best yield is far too slow',
			body: [
				'The yield is best when cold, but at 200 °C the molecules rarely collide hard enough, even with a catalyst. The ammonia would take far too long to form.',
				'Hotter is faster but gives less. <b>About 450 °C</b> is the compromise: a smaller yield, made quickly. Making 25 % in a minute beats making 86 % in a week.'
			],
			callout: {
				kind: 'concept',
				text: 'In the same way, 200 atm is a compromise on cost: higher pressures need thicker steel, bigger compressors and more energy, and are more dangerous.'
			},
			changes: ['− yield bar', '+ yield and rate on one graph', '+ the compromise'],
			metrics: { T: '450 °C', p: '200 atm', yield: 'roughly 25–30 %' },
			scene: { entities: tooSlow() }
		},
		{
			short: 'Iron catalyst',
			chapter: 'insight',
			title: 'The catalyst gets there sooner',
			body: [
				'The $\\ce{N#N}$ triple bond makes the uncatalysed hill very high. Finely divided <b>iron</b> gives a route with a much lower hill: the gases stick to the iron surface, the bonds weaken, and the reaction runs fast at 450 °C.',
				'The start and end levels stay where they are, so ΔH is still −92 kJ/mol and the equilibrium mixture is the same. The catalyst lets the plant reach it in seconds instead of years.'
			],
			callout: {
				kind: 'warn',
				text: 'The iron catalyst does not increase the yield. It speeds up the forward and backward reactions equally, so equilibrium arrives sooner, with the same amount of ammonia.'
			},
			changes: ['− yield and rate graph', '+ energy profile with the iron route'],
			metrics: { T: '450 °C', p: '200 atm', yield: 'same, sooner' },
			scene: { entities: ironCatalyst() }
		},
		{
			short: 'The loop',
			chapter: 'insight',
			title: 'Nothing is wasted: the recycling loop',
			body: [
				'The gases pass through the converter too fast to reach equilibrium: only about 15 % becomes ammonia on each pass. Then they are cooled. Ammonia boils at −33 °C, so it <b>condenses</b> into a liquid and is run off.',
				'The nitrogen and hydrogen left over go back round for another try. Removing the ammonia also pulls the equilibrium to the right. With recycling, about <b>98 %</b> of the gas ends up as ammonia.'
			],
			callout: {
				kind: 'insight',
				text: 'The heat given out by the reaction is used to warm the incoming gases, so the plant saves energy too.'
			},
			changes: ['− energy profile', '+ the plant as a loop'],
			metrics: { T: '450 °C', p: '200 atm', yield: '15 % per pass, 98 % overall' },
			scene: { entities: loop() }
		},
		{
			short: 'Your turn',
			chapter: 'technique',
			title: 'How much ammonia from 28 tonnes of nitrogen?',
			body: [
				'With recycling, almost all the nitrogen ends up as ammonia. A plant uses 28 tonnes of nitrogen in a day. What mass of ammonia does it make, in tonnes?'
			],
			revealBody: [
				'28 tonnes is $2.8 \\times 10^{7}$ g, which is $1.0 \\times 10^{6}$ mol of $\\ce{N2}$. Each $\\ce{N2}$ gives two $\\ce{NH3}$: $2.0 \\times 10^{6}$ mol × 17.0 g/mol = <b>34 tonnes</b>. That matches the mass of the 28 t of nitrogen plus the 6 t of hydrogen it reacts with.'
			],
			changes: [
				'− loop',
				'+ working',
				'+ ammonia tank',
				'~ (after you answer) the working fills in'
			],
			metrics: yourTurn(false).metrics,
			interact: {
				kind: 'input',
				prompt: 'Mass of ammonia = … tonnes',
				answer: 34,
				tolerance: 0.5,
				hints: [
					{ values: [17], text: 'Each $\\ce{N2}$ makes two $\\ce{NH3}$. Double the moles.' },
					{ values: [56], text: 'Use the mass of $\\ce{NH3}$, 17.0 g/mol, not 28.0.' },
					{ values: [28], text: 'Mass is conserved, but hydrogen is added too. Work in moles.' }
				],
				otherHint:
					'Moles of $\\ce{N2}$ = mass ÷ 28.0; moles of $\\ce{NH3}$ = twice that; mass = moles × 17.0.'
			},
			scene: yourTurn(false).scene,
			live: ({ revealed }) => yourTurn(revealed === true)
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li><b>Haber process</b>: $\\ce{N2 + 3H2 <=> 2NH3}$, ΔH = −92 kJ/mol.</li><li>Low temperature favours ammonia (exothermic), but is too slow: <b>450 °C</b> is a compromise.</li><li>High pressure favours ammonia (4 molecules → 2) and speeds it up: <b>200 atm</b> is a compromise on cost and safety.</li><li>An <b>iron catalyst</b> makes it fast enough; it does not change the yield.</li><li>Ammonia is condensed out and the leftover gases recycled, so nearly all of them are used.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next module: acids and bases as equilibria, where K tells you how strong an acid is.'
			},
			changes: ['− working', '+ the conditions table'],
			metrics: { T: '450 °C', p: '200 atm', yield: 'about 15 % per pass, 98 % overall' },
			scene: { entities: recapScene() }
		}
	],
	quiz: [
		{
			kind: 'number',
			question:
				'$\\ce{N2 + 3H2 <=> 2NH3}$. How many tonnes of hydrogen react with 28 tonnes of nitrogen? (N = 14, H = 1)',
			answer: 6,
			tolerance: 0.01,
			unit: 'tonnes',
			explain:
				'1 mol $\\ce{N2}$ (28) reacts with 3 mol $\\ce{H2}$ ($3 \\times 2 = 6$), so the mass ratio is 28 : 6: 28 t of nitrogen needs 6 t of hydrogen.'
		},
		{
			kind: 'choice',
			question: 'High pressure gives more ammonia. Why not run the Haber process at 1000 atm?',
			choices: [
				{
					text: 'The thick pipes and powerful pumps cost too much and are less safe',
					correct: true
				},
				{ text: 'Ammonia would turn back into nitrogen and hydrogen' },
				{ text: 'The iron catalyst stops working at high pressure' }
			],
			explain:
				'200 atm is a compromise: a good yield without the cost and danger of extreme pressure.'
		},
		{
			kind: 'choice',
			question: 'What does the iron catalyst do in the Haber process?',
			choices: [
				{ text: 'It raises the yield of ammonia' },
				{ text: 'It makes the forward reaction exothermic' },
				{ text: 'It makes equilibrium arrive faster, without changing the yield', correct: true }
			],
			explain:
				'A catalyst speeds both directions equally, so it saves time but leaves the equilibrium amount unchanged.'
		}
	]
};

export default lesson;
