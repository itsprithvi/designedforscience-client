import type { Entity } from '@dfs/engine';
import { circle, counter, grid, panel, rect, segment, table, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/16-nuclear-and-particles/06-fission-and-fusion.md
 * No physics kit yet: nuclei are hex-packed clusters of `counter`s (protons
 * red with "+", neutrons muted), as in `isotopes`; heavy nuclei show 19–20
 * counters (not every nucleon). The wobbling uranium-236 is a cluster with
 * scaleX/scaleY. Chain generations are one-row dot `grid`s; the reactor is
 * polygon rects.
 *
 * 1 u ↔ 931.5 MeV. Fission n + U-235 → Ba-141 + Kr-92 + 3n: 236.0526 − 235.8666
 * = 0.1860 u → 173 MeV, + about 26 MeV from the pieces' decays ≈ 200 MeV;
 * 200 ÷ 236 = 0.85 MeV per nucleon. D + T → He-4 + n: 5.03015 − 5.01127
 * = 0.01888 u → 17.6 MeV, 3.5 per nucleon. ke²/(3 fm) = 7.7e-14 J = 0.48 MeV.
 */

type Entities = Record<string, Entity>;

/** Hexagonal lattice points (unit spacing), nearest the centre first. */
const SLOTS: [number, number][] = (() => {
	const pts: [number, number, number, number][] = [];
	for (let i = -4; i <= 4; i++)
		for (let j = -4; j <= 4; j++) {
			const x = i + j / 2;
			const y = (j * Math.sqrt(3)) / 2;
			const d = Math.round(Math.hypot(x, y) * 1000);
			const a = (Math.atan2(y, x) + 2 * Math.PI) % (2 * Math.PI);
			pts.push([x, y, d, a]);
		}
	pts.sort((p, q) => p[2] - q[2] || p[3] - q[3]);
	return pts.slice(0, 24).map(([x, y]) => [x, y]);
})();

/**
 * A cluster of `total` nucleons centred on (cx, cy), about `z` of them protons,
 * spread evenly. Extra placement props (scale, origin) go on every counter.
 */
function cluster(
	id: string,
	cx: number,
	cy: number,
	total: number,
	z: number,
	r = 9,
	extra: Record<string, unknown> = {}
): Entities {
	const pts = SLOTS.slice(0, total);
	const mx = pts.reduce((s, p) => s + p[0], 0) / total;
	const my = pts.reduce((s, p) => s + p[1], 0) / total;
	const gap = 2 * r + 1;
	const out: Entities = {};
	pts.forEach(([x, y], i) => {
		const proton = Math.floor(((i + 1) * z) / total) > Math.floor((i * z) / total);
		out[`${id}${i}`] = counter(cx + (x - mx) * gap, cy + (y - my) * gap, {
			r,
			tone: proton ? 'error' : 'muted',
			...(proton ? { text: '+' } : {}),
			...extra
		});
	});
	return out;
}

const nucleon = (x: number, y: number, proton: boolean, r = 14) =>
	counter(x, y, { r, tone: proton ? 'error' : 'muted', ...(proton ? { text: '+' } : {}) });

// ── steps 1–3: fission ─────────────────────────────────────────────────────
function puzzle(): Entities {
	return {
		nIn: counter(60, 200, { r: 9, tone: 'muted' }),
		nInL: text(60, 232, 'slow neutron', { size: 15, tone: 'muted' }),
		a1: segment(78, 200, 170, 200, { width: 2.5, arrow: 'end' }),
		...cluster('u', 230, 200, 19, 7),
		uL1: text(230, 270, 'uranium-235', { size: 17 }),
		uL2: text(230, 296, '92 protons', { size: 15, tone: 'muted' }),
		a2: segment(290, 200, 360, 200, { width: 2.5, arrow: 'end' }),
		q: text(400, 200, '?', { size: 48, tone: 'unknown' }),
		found: panel(
			445,
			120,
			330,
			[
				'fired: slow neutrons at uranium',
				'found: barium',
				'barium: 56 protons',
				'uranium: 92 protons'
			],
			{ title: 'Berlin, 1938', size: 17, highlight: 1 }
		)
	};
}

const ROW_Y = 135;
const W_C = { x: 305, y: ROW_Y };

function splitRow(fast: boolean): Entities {
	return {
		nIn: counter(35, ROW_Y, { r: 9, tone: 'muted' }),
		...cluster('u', 115, ROW_Y, 19, 7, 8),
		uL1: text(115, 195, 'uranium-235', { size: 15 }),
		a1: segment(165, ROW_Y, 220, ROW_Y, { width: 2.5, arrow: 'end' }),
		...cluster('w', W_C.x, W_C.y, 20, 8, 8, {
			scaleX: 1.35,
			scaleY: 0.8,
			origin: [W_C.x, W_C.y]
		}),
		wL1: text(W_C.x, 195, 'uranium-236,', { size: 15 }),
		wL2: text(W_C.x, 217, 'wobbling', { size: 15, tone: 'muted' }),
		a2: segment(375, ROW_Y, 425, ROW_Y, { width: 2.5, arrow: 'end' }),
		...cluster('ba', 485, 92, 11, 4, 8),
		baL: text(535, 92, 'barium-141', { size: 15, anchor: 'start' }),
		...cluster('kr', 485, 185, 8, 3, 8),
		krL: text(535, 185, 'krypton-92', { size: 15, anchor: 'start' }),
		...(fast ? { fast: text(600, 138, 'fast!', { size: 16, tone: 'result', bold: true }) } : {}),
		n0: counter(685, 90, { r: 9, tone: 'muted' }),
		n1: counter(685, 135, { r: 9, tone: 'muted' }),
		n2: counter(685, 180, { r: 9, tone: 'muted' }),
		n0a: segment(699, 90, 745, 90, { width: 2, arrow: 'end' }),
		n1a: segment(699, 135, 745, 135, { width: 2, arrow: 'end' }),
		n2a: segment(699, 180, 745, 180, { width: 2, arrow: 'end' }),
		nL: text(705, 215, '3 neutrons', { size: 15 })
	};
}

// ── step 4: chain reaction ─────────────────────────────────────────────────
const CHAINS: Record<string, { rows: number[]; note: string }> = {
	'0.5': { rows: [4, 2, 1, 0, 0], note: 'on average 0.5 more each: it dies out' },
	'1': { rows: [4, 4, 4, 4, 4], note: '1 more each: it stays steady' },
	'2': { rows: [4, 8, 16, 32, 64], note: '2 more each: it doubles' }
};

function chainScene(k: string) {
	const c = CHAINS[k] ?? CHAINS['2']!;
	const out: Entities = {};
	const cell = 10;
	c.rows.forEach((n, i) => {
		const y = 80 + i * 60;
		out[`gen${i}`] = text(30, y, `gen ${i}`, { size: 16, anchor: 'start', tone: 'muted' });
		if (n > 0) {
			out[`row${i}`] = grid(400 - (n * cell) / 2, y - cell / 2, 1, n, {
				cell,
				dots: true,
				shaded: n,
				tone: 'accent'
			});
			out[`cnt${i}`] = text(740, y, String(n), { size: 17 });
		} else {
			out[`none${i}`] = text(400, y, 'none', { size: 16, tone: 'muted' });
			out[`cnt${i}`] = text(740, y, '0', { size: 17, tone: 'muted' });
		}
	});
	out.note = text(400, 385, c.note, { size: 18, tone: 'accent' });
	return {
		scene: { entities: out },
		metrics: { rx: 'U-235 fission', E: '200 MeV', per: '0.85 MeV', k }
	};
}

// ── step 5: the reactor ────────────────────────────────────────────────────
function reactor(revealed: boolean): Entities {
	const out: Entities = {
		tank: rect(60, 90, 360, 290, { tone: 'teal', fill: 0.18 }),
		waterL: text(240, 366, revealed ? 'heavy water' : 'water', { size: 15, tone: 'teal' }),
		fuelL: text(240, 405, 'fuel rods (uranium)', { size: 16, tone: 'accent' }),
		ctrlL: text(232, 48, 'control rods', { size: 16 })
	};
	[100, 180, 260, 340].forEach((x, i) => {
		out[`fuel${i}`] = rect(x, 130, 24, 220, { tone: 'accent', fill: 0.6 });
	});
	[144, 224, 304].forEach((x, i) => {
		out[`ctrl${i}`] = rect(x, 70, 16, 160, { tone: 'ink', fill: 0.75 });
	});
	out.info = panel(
		460,
		110,
		315,
		revealed
			? [
					'fuel: uranium',
					'control rods: soak up neutrons',
					'heavy water: slows neutrons',
					'keeps $k$ at exactly 1'
				]
			: ['fuel: uranium', 'control rods: ?', 'water: ?'],
		{ title: 'Reactor', size: 17, ...(revealed ? { highlight: 3 } : {}) }
	);
	return out;
}

// ── steps 6–7: fusion ──────────────────────────────────────────────────────
function dt(dx: number, tx: number, y: number): Entities {
	return {
		d0: nucleon(dx - 15, y, true),
		d1: nucleon(dx + 15, y, false),
		t0: nucleon(tx, y - 13, true),
		t1: nucleon(tx - 15, y + 13, false),
		t2: nucleon(tx + 15, y + 13, false)
	};
}

function fusionRow(): Entities {
	return {
		...dt(90, 210, 140),
		plus1: text(150, 140, '+', { size: 26 }),
		dL: text(90, 195, 'hydrogen-2', { size: 15 }),
		tL: text(210, 195, 'hydrogen-3', { size: 15 }),
		fa: segment(260, 140, 345, 140, { width: 2.5, arrow: 'end' }),
		he0: nucleon(405, 125, true),
		he1: nucleon(435, 125, false),
		he2: nucleon(405, 155, false),
		he3: nucleon(435, 155, true),
		heL: text(420, 195, 'helium-4', { size: 15 }),
		plus2: text(480, 140, '+', { size: 26 }),
		nf: nucleon(520, 140, false),
		nfa: segment(538, 140, 580, 140, { width: 2, arrow: 'end' }),
		nfL: text(530, 195, 'neutron', { size: 15 }),
		mev: text(675, 140, '+ 17.6 MeV', { size: 20, tone: 'result', bold: true })
	};
}

const FUSION = { rx: 'D–T fusion', E: '17.6 MeV', per: '3.5 MeV', k: '—' };
const BOTH = { rx: 'both', E: '200 MeV or 17.6 MeV', per: '0.85 or 3.5 MeV', k: '—' };
const FISSION = { rx: 'U-235 fission', E: '200 MeV', per: '0.85 MeV' };

const lesson: LessonInput = {
	id: 'fission-and-fusion',
	title: 'Fission and fusion',
	summary:
		'In 1938 two chemists fired neutrons at uranium and found barium, an element far lighter. They had split the atom, and opened the way to nuclear power and to understanding the Sun.',
	level: 'advanced',
	minutes: 10,
	version: 1,
	requires: ['mass-energy'],
	metrics: [
		{ key: 'rx', label: 'Reaction' },
		{ key: 'E', label: 'Energy each' },
		{ key: 'per', label: 'Per nucleon' },
		{ key: 'k', label: 'Chain number' }
	],
	goals: [
		{
			text: 'Describe fission of uranium-235 and check that nucleons and protons balance',
			step: 2
		},
		{ text: 'Find the energy given out by one fission from the masses, about 200 MeV', step: 3 },
		{ text: 'Explain a chain reaction and how a reactor keeps it steady', step: 5 },
		{ text: 'Find the energy of a fusion reaction and compare it with fission', step: 6 },
		{ text: 'Explain why fusion needs such enormous temperatures', step: 7 }
	],
	steps: [
		{
			short: 'Barium from uranium',
			chapter: 'problem',
			title: 'How did barium come out of uranium?',
			body: [
				'In 1938, Otto Hahn and Fritz Strassmann fired slow neutrons at uranium. They expected to make elements a little heavier than uranium. Instead, they found <b>barium</b>.',
				'Barium has only 56 protons; uranium has 92. Nothing they knew could knock 36 protons off a nucleus at once. <b>Where did the barium come from?</b>'
			],
			callout: {
				kind: 'concept',
				text: 'Pictures in this lesson show a nucleus as a cluster of balls. A real uranium nucleus has 235 nucleons, far too many to draw.'
			},
			changes: ['+ a slow neutron', '+ a uranium-235 nucleus', '+ what Hahn and Strassmann found'],
			metrics: { rx: '?', E: '?', per: '?', k: '?' },
			scene: { entities: puzzle() }
		},
		{
			short: 'Split in two',
			chapter: 'explore',
			title: 'The nucleus splits in two',
			body: [
				'Lise Meitner and Otto Frisch worked it out. The uranium-235 nucleus <b>takes in the slow neutron</b> and becomes uranium-236. It wobbles like a drop of water, stretches, and splits into two middle-sized nuclei, here barium and krypton, plus 3 spare neutrons.',
				'They called it <b>fission</b>, splitting. Check the numbers: the nucleons and the protons are the same before and after.'
			],
			callout: {
				kind: 'tip',
				text: 'A slow neutron works better than a fast one. It is not a bullet smashing the nucleus: it is caught, and the nucleus splits itself.'
			},
			changes: [
				'− the question',
				'+ uranium-236 wobbling and splitting',
				'+ barium, krypton and 3 neutrons',
				'+ the equation, checked'
			],
			metrics: { rx: 'U-235 fission', E: '?', per: '?', k: '?' },
			scene: {
				entities: {
					...splitRow(false),
					eq: panel(
						60,
						250,
						680,
						[
							'$^{1}_{0}\\text{n} + {}^{235}_{92}\\text{U} \\to {}^{141}_{56}\\text{Ba} + {}^{92}_{36}\\text{Kr} + 3\\,{}^{1}_{0}\\text{n}$',
							'nucleons: $1 + 235 = 141 + 92 + 3 = 236$',
							'protons: $92 = 56 + 36$'
						],
						{ size: 18, lineH: 38 }
					)
				}
			}
		},
		{
			short: 'About 200 MeV',
			chapter: 'derive',
			title: 'How much energy does one fission give out?',
			body: [
				'Add up the masses before and after. After the split, <b>0.1860 u is missing</b>. Using 1 u = 931.5 MeV from the last lesson, that is 173 MeV, given out at once as the motion of the two flying pieces.',
				'The pieces are radioactive and decay later, giving out about 26 MeV more. In all, <b>one fission gives out about 200 MeV</b>, or $200 \\div 236 = 0.85$ MeV for each nucleon that went in.'
			],
			callout: {
				kind: 'insight',
				text: 'Burning one carbon atom in coal gives out about 4 eV. One fission gives out about 50 million times as much. So 1 kg of uranium-235 gives $8.2 \\times 10^{13}$ J.'
			},
			changes: ['− the equation', '+ mass before and after', '+ the energy of one fission'],
			metrics: { ...FISSION, k: '?' },
			scene: {
				entities: {
					...splitRow(true),
					mass: panel(
						60,
						240,
						680,
						[
							'before: $235.0439 + 1.0087 = 236.0526$ u',
							'after: $140.9144 + 91.9262 + 3 \\times 1.0087 = 235.8666$ u',
							'missing: $0.1860\\ \\text{u} \\times 931.5 = 173$ MeV',
							'pieces’ later decays: about 26 MeV more',
							'in all: about 200 MeV'
						],
						{ title: 'Mass before and after', size: 16, lineH: 28, highlight: 4 }
					)
				}
			}
		},
		{
			short: 'Chain reaction',
			chapter: 'explore',
			title: 'One fission can start many more',
			body: [
				'Each fission gives out 2 or 3 neutrons, and each can split another uranium-235 nucleus. That gives a <b>chain reaction</b>. What matters is how many new fissions each fission sets off on average: the <b>chain number</b> $k$.',
				'Use the toggle. Start with 4 fissions. With $k = 2$ the count doubles every generation; with $k = 0.5$ it halves and dies away; with $k = 1$ it stays the same.'
			],
			callout: {
				kind: 'concept',
				text: 'Neutrons that escape from the fuel, or are caught by other nuclei, don’t cause a fission. That is why $k$ can be less than the 2 or 3 neutrons each fission gives out.'
			},
			changes: [
				'− the nuclei and masses',
				'+ five generations of fissions',
				'+ toggle: chain number k'
			],
			metrics: chainScene('2').metrics,
			interact: {
				kind: 'toggle',
				key: 'k',
				label: 'Chain number k',
				value: '2',
				options: [
					{ value: '0.5', label: 'k = 0.5' },
					{ value: '1', label: 'k = 1' },
					{ value: '2', label: 'k = 2' }
				]
			},
			scene: chainScene('2').scene,
			live: (v) => chainScene(String(v.k))
		},
		{
			short: 'Keep it steady',
			chapter: 'predict',
			title: 'What does a power station need?',
			body: [
				'A generation of fissions lasts less than a thousandth of a second. A nuclear power station uses the heat from fission to boil water and turn a turbine. How must it run its chain reaction?'
			],
			revealBody: [
				'<b>Steady, at exactly $k = 1$.</b> Each fission sets off one more, so the heat comes out at a steady rate. <b>Control rods</b> of boron or cadmium soak up spare neutrons: lower them and $k$ drops, raise them and it rises.',
				'Most of India’s reactors use <b>heavy water</b>, from the isotopes lesson, to slow the neutrons down, because uranium-235 catches slow neutrons best.'
			],
			callout: {
				kind: 'warn',
				text: 'A reactor cannot blow up like an atom bomb. Most of India’s reactors use natural uranium, only 0.7% uranium-235; a bomb needs over 90%. A reactor can overheat if its cooling fails, so it has many safety systems.'
			},
			changes: [
				'− the generations',
				'+ a reactor core',
				'~ (after you answer) control rods and heavy water explained'
			],
			metrics: { ...FISSION, k: '?' },
			predict: {
				question: 'A power station must keep its chain reaction…',
				choices: [
					{
						text: 'growing, for as much power as possible',
						hint: 'A generation lasts under a thousandth of a second. Doubling that often, the heat would run away in moments.'
					},
					{ text: 'steady: each fission sets off exactly one more', correct: true },
					{
						text: 'dying away, to be safe',
						hint: 'With $k$ below 1 the fissions die out in a few generations, and the station makes no power.'
					},
					{
						text: 'none needed: uranium splits by itself',
						hint: 'Uranium-235 splits by itself only very rarely. It is the neutrons that keep the splitting going.'
					}
				]
			},
			scene: { entities: reactor(false) },
			live: ({ revealed }) =>
				revealed ? { scene: { entities: reactor(true) }, metrics: { ...FISSION, k: '1' } } : {}
		},
		{
			short: 'Join together',
			chapter: 'derive',
			title: 'Fusion: joining light nuclei',
			body: [
				'At the other end of the curve, light nuclei can <b>join</b>. Hydrogen-2 (deuterium) and hydrogen-3 (tritium) fuse into helium-4 and a spare neutron. This is <b>fusion</b>.',
				'The masses show 0.01888 u missing: 17.6 MeV. That is less than one fission, but only 5 nucleons go in. Per nucleon it is <b>3.5 MeV, about 4 times fission’s 0.85 MeV</b>, so a kilogram of fusion fuel gives about 4 times as much energy.'
			],
			callout: {
				kind: 'concept',
				text: 'The Sun fuses ordinary hydrogen into helium in several steps. The total is the same as in the last lesson: about $4 \\times 10^9$ kg of mass turned into energy every second.'
			},
			changes: ['− the reactor', '+ hydrogen-2 and hydrogen-3 joining', '+ mass before and after'],
			metrics: FUSION,
			scene: {
				entities: {
					...fusionRow(),
					mass: panel(
						60,
						235,
						680,
						[
							'before: $2.01410 + 3.01605 = 5.03015$ u',
							'after: $4.00260 + 1.00867 = 5.01127$ u',
							'missing: $0.01888\\ \\text{u} \\times 931.5 = 17.6$ MeV',
							'per nucleon: $17.6 \\div 5 = 3.5$ MeV'
						],
						{ title: 'Mass before and after', size: 17, highlight: 3 }
					)
				}
			}
		},
		{
			short: 'Why it’s hard',
			chapter: 'insight',
			title: 'Why is fusion so hard to do?',
			body: [
				'Both nuclei are positive, so they <b>push each other away</b>. The strong force that joins them only reaches about $3 \\times 10^{-15}$ m. To get that close, they must hit head-on at enormous speed: 0.48 MeV of energy each time.',
				'That means a gas <b>hotter than the centre of the Sun</b>, around 150 million °C, held away from any wall by magnets. The Sun manages at 15 million °C because it is huge and dense, and a few nuclei slip through the barrier by quantum tunnelling.'
			],
			callout: {
				kind: 'insight',
				text: 'India is a partner in ITER, the giant fusion experiment being built in France. Its goal is to get ten times more energy out of fusion than it puts in to heat the gas.'
			},
			changes: ['− the fusion equation', '+ two nuclei repelling', '+ the energy needed to touch'],
			metrics: FUSION,
			scene: {
				entities: {
					...dt(130, 270, 180),
					dRing: circle(130, 180, 46, { tone: 'muted', dashed: true }),
					tRing: circle(270, 180, 46, { tone: 'muted', dashed: true }),
					pushD: segment(78, 180, 32, 180, { tone: 'error', width: 3, arrow: 'end' }),
					pushT: segment(322, 180, 368, 180, { tone: 'error', width: 3, arrow: 'end' }),
					rep: text(200, 100, 'both positive: they repel', { size: 17, tone: 'error' }),
					reach1: text(200, 262, 'strong force reaches', { size: 15, tone: 'muted' }),
					reach2: text(200, 285, 'only this far', { size: 15, tone: 'muted' }),
					dL: text(130, 320, 'hydrogen-2', { size: 15 }),
					tL: text(270, 320, 'hydrogen-3', { size: 15 }),
					close: panel(
						400,
						90,
						375,
						[
							'to touch: $r = 3 \\times 10^{-15}$ m',
							'$U = \\dfrac{ke^2}{r} = 7.7 \\times 10^{-14}$ J',
							'$= 0.48$ MeV of push to beat',
							'Sun’s centre: 15 million °C',
							'on Earth: 150 million °C'
						],
						{ title: 'Getting close enough', size: 17, highlight: 2 }
					)
				}
			}
		},
		{
			short: 'Side by side',
			chapter: 'insight',
			title: 'Fission and fusion side by side',
			body: [
				'Both climb the binding-energy curve towards iron, and both turn lost mass into energy. <b>Fission</b> already makes electricity: India’s first nuclear power station, at Tarapur, started in 1969.',
				'<b>Fusion</b> gives more energy per kilogram, its fuel can be made from sea water and lithium, and it leaves helium rather than long-lived radioactive waste. But nobody has yet run it as a power station.'
			],
			callout: {
				kind: 'tip',
				text: 'The radioactive pieces left by fission must be stored safely for a very long time. The next lesson is about living safely with radiation.'
			},
			changes: ['− the nuclei', '+ a table comparing fission and fusion'],
			metrics: BOTH,
			scene: {
				entities: {
					cmp: table(
						60,
						70,
						[
							['', 'Fission', 'Fusion'],
							['What happens', 'a heavy nucleus splits', 'light nuclei join'],
							['Fuel', 'uranium-235', 'hydrogen-2 and -3'],
							['Per nucleon', '0.85 MeV', '3.5 MeV'],
							['Leftovers', 'radioactive pieces', 'helium'],
							['Used', 'power stations', 'the Sun; experiments']
						],
						{ colW: [200, 250, 250], rowH: 48, header: true, size: 17, highlightRow: 3 }
					)
				}
			}
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li><b>Fission</b>: a slow neutron makes uranium-235 split into two middle-sized nuclei and 2 or 3 neutrons. Nucleons and protons balance.</li><li>The missing mass makes <b>about 200 MeV</b> per fission, about 50 million times a chemical reaction.</li><li>The neutrons can cause a <b>chain reaction</b>. A reactor uses control rods to hold it at $k = 1$.</li><li><b>Fusion</b>: light nuclei join. Hydrogen-2 + hydrogen-3 gives 17.6 MeV, 3.5 MeV per nucleon.</li><li>Fusion needs over 100 million °C on Earth, because both nuclei are positive and repel.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: using radiation safely, in hospitals, factories and homes.'
			},
			changes: ['− the table', '+ fission and fusion, small', '+ recap card'],
			metrics: BOTH,
			scene: {
				entities: {
					...cluster('u', 70, 110, 19, 7, 6),
					ra1: segment(112, 110, 150, 110, { width: 2, arrow: 'end' }),
					...cluster('ba', 195, 85, 11, 4, 6),
					...cluster('kr', 195, 145, 8, 3, 6),
					n0: counter(262, 80, { r: 6, tone: 'muted' }),
					n1: counter(262, 110, { r: 6, tone: 'muted' }),
					n2: counter(262, 140, { r: 6, tone: 'muted' }),
					fisL: text(165, 200, 'fission: split', { size: 17, tone: 'accent' }),
					d0: nucleon(45, 270, true, 11),
					d1: nucleon(69, 270, false, 11),
					t0: nucleon(130, 259, true, 11),
					t1: nucleon(118, 281, false, 11),
					t2: nucleon(142, 281, false, 11),
					ra2: segment(165, 270, 200, 270, { width: 2, arrow: 'end' }),
					he0: nucleon(228, 258, true, 11),
					he1: nucleon(252, 258, false, 11),
					he2: nucleon(228, 282, false, 11),
					he3: nucleon(252, 282, true, 11),
					nf: nucleon(300, 270, false, 11),
					fusL: text(165, 330, 'fusion: join', { size: 17, tone: 'teal' }),
					rules: panel(
						380,
						80,
						395,
						[
							'Fission: heavy nucleus splits',
							'One fission: about 200 MeV',
							'Chain reaction: keep $k = 1$',
							'Fusion: light nuclei join',
							'Fusion: more energy per nucleon'
						],
						{ title: 'Rules', size: 17 }
					)
				}
			}
		}
	],
	quiz: [
		{
			kind: 'number',
			question:
				'In one fission the products are 0.20 u lighter than what went in. Energy released, to the nearest MeV?',
			answer: 186,
			tolerance: 0.5,
			unit: 'MeV',
			explain: '$0.20 \\times 931.5 = 186.3$ MeV, about 186 MeV.'
		},
		{
			kind: 'choice',
			question: 'What do the control rods in a reactor do?',
			choices: [
				{ text: 'Slow the neutrons down so they can cause fission' },
				{ text: 'Absorb neutrons to keep each fission causing exactly one more', correct: true },
				{ text: 'Cool the core by carrying heat away' },
				{ text: 'Add uranium fuel to the core' }
			],
			explain:
				'Absorbing spare neutrons holds the chain at $k = 1$: steady, neither dying out nor running away.'
		},
		{
			kind: 'choice',
			question: 'Why does fusion on Earth need temperatures of over 100 million °C?',
			choices: [
				{ text: 'Hydrogen only melts at that temperature' },
				{
					text: 'Both nuclei are positive and repel, so they must be very fast to get close',
					correct: true
				},
				{ text: 'Neutrons only move at that temperature' },
				{ text: 'Fusion needs heat to absorb energy' }
			],
			explain:
				'Only very fast nuclei can get close enough, against the electric push, for the strong force to join them.'
		}
	]
};

export default lesson;
