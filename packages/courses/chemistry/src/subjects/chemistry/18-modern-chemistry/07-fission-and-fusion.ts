import type { Entity, Tone } from '@dfs/engine';
import { counter, panel, polygon, rect, segment, table, text } from '@dfs/kit-math-2d';
import type { LessonInput } from '../../../schema';

/*
 * Storyboard: curriculum/18-modern-chemistry/07-fission-and-fusion.md
 * Checked (python3), c = 3.00e8 m/s:
 *   n + U-235 → Ba-141 + Kr-92 + 3n: tops 1 + 235 = 141 + 92 + 3, bottoms 0 + 92 = 56 + 36.
 *   Before 235.0439 + 1.0087 = 236.0526 g; after 140.9144 + 91.9262 + 3.0260 = 235.8666 g; lost 0.186 g.
 *   E = 1.86e-4 × 9.0e16 = 1.67e13 J/mol; with later decays (200 MeV each) 1.93e10 kJ/mol.
 *   Per gram 1.93e10 / 235 = 8.2e7 kJ; carbon 394 / 12.0 = 32.8 kJ/g; ratio 2.5 million.
 *   H-2 + H-3 → He-4 + n: tops 2 + 3 = 4 + 1, bottoms 1 + 1 = 2 + 0;
 *   lost 5.0302 − 5.0113 = 0.0189 g; E = 1.70e12 J/mol; per gram 3.4e8 kJ = 4.1 × fission.
 */

type Entities = Record<string, Entity>;

const E_FIS = '$1.93 \\times 10^{10}$ kJ/mol';

// ── nucleus picture (as in radioactivity) ───────────────────────────────────
function nucleus(
	id: string,
	x: number,
	y: number,
	r: number,
	p: string,
	n: string,
	tone: Tone
): Entities {
	return {
		[id]: counter(x, y, { r, tone, text: '' }),
		[`${id}p`]: text(x, y - 11, p, { size: 15 }),
		[`${id}n`]: text(x, y + 11, n, { size: 15 })
	};
}
const neutron = (id: string, x: number, y: number, r = 12) =>
	counter(x, y, { r, tone: 'muted', text: '' });

// ── step 1: one gram against tonnes ─────────────────────────────────────────
function puzzle(): Entities {
	return {
		pellet: rect(138, 188, 24, 24, { tone: 'accent', fill: 0.8 }),
		pelletL: text(150, 250, '1 g of uranium-235', { size: 17 }),
		pelletL2: text(150, 278, 'every nucleus split', { size: 15, tone: 'muted' }),
		eq: text(300, 200, '=', { size: 40 }),
		coal: polygon(
			[400, 320, 430, 250, 480, 200, 540, 150, 600, 130, 660, 160, 710, 220, 745, 280, 760, 320],
			{ tone: 'ink', fill: 0.8 }
		),
		coalL: text(580, 350, 'about 2.5 tonnes of coal, burned', { size: 17 }),
		q: text(400, 405, 'Where does so much energy come from?', { size: 20, tone: 'unknown' })
	};
}

// ── step 2: fission ─────────────────────────────────────────────────────────
function fission(): Entities {
	return {
		nIn: neutron('nIn', 45, 130),
		nInL: text(45, 160, 'neutron', { size: 14, tone: 'muted' }),
		a1: segment(62, 130, 118, 130, { width: 3, arrow: 'end' }),
		...nucleus('u', 175, 130, 50, '92 p', '143 n', 'given'),
		uL: text(175, 200, 'uranium-235', { size: 15 }),
		a2: segment(232, 130, 300, 130, { width: 3, arrow: 'end' }),
		...nucleus('ba', 360, 90, 40, '56 p', '85 n', 'accent'),
		...nucleus('kr', 360, 190, 34, '36 p', '56 n', 'blue'),
		baL: text(450, 75, 'barium-141', { size: 15, anchor: 'start' }),
		krL: text(450, 205, 'krypton-92', { size: 15, anchor: 'start' }),
		n1: neutron('n1', 600, 95, 10),
		n2: neutron('n2', 600, 135, 10),
		n3: neutron('n3', 600, 175, 10),
		o1: segment(616, 95, 660, 95, { width: 2, arrow: 'end' }),
		o2: segment(616, 135, 660, 135, { width: 2, arrow: 'end' }),
		o3: segment(616, 175, 660, 175, { width: 2, arrow: 'end' }),
		nOutL: text(630, 212, '3 neutrons', { size: 14, tone: 'muted' }),
		work: panel(
			60,
			255,
			680,
			[
				'$\\ce{^{1}_{0}n + ^{235}_{92}U -> ^{141}_{56}Ba + ^{92}_{36}Kr + 3 ^{1}_{0}n}$',
				'tops: $1 + 235 = 141 + 92 + 3 = 236$',
				'bottoms: $0 + 92 = 56 + 36 + 0$'
			],
			{ title: 'Both rows balance', size: 16, lineH: 40 }
		)
	};
}

// ── step 3: weigh it ────────────────────────────────────────────────────────
function weigh(revealed: boolean) {
	const e: Entities = {
		before: panel(
			40,
			70,
			340,
			['uranium-235: 235.0439 g', 'neutrons: 1.0087 g', 'total: 236.0526 g'],
			{ title: 'Before (1 mol of fissions)', size: 16, lineH: 46 }
		),
		after: panel(
			420,
			70,
			340,
			[
				'barium-141: 140.9144 g',
				'krypton-92: 91.9262 g',
				'3 mol neutrons: 3.0260 g',
				revealed ? 'total: 235.8666 g' : 'total: ?'
			],
			{ title: 'After', size: 16, lineH: 46, highlight: 3 }
		)
	};
	if (revealed)
		e.lost = text(400, 340, 'mass lost: 0.186 g per mole', { size: 22, tone: 'result' });
	return {
		scene: { entities: e },
		metrics: { rx: 'U-235 fission', dm: revealed ? '0.186 g/mol' : '?', E: '?', k: '?' }
	};
}

// ── step 4: E = mc² ─────────────────────────────────────────────────────────
function energy(): Entities {
	return {
		emc: panel(
			30,
			50,
			410,
			[
				'$E = mc^2$, with $c = 3.00 \\times 10^8$ m/s',
				'$m = 0.186$ g $= 1.86 \\times 10^{-4}$ kg',
				'$E = 1.86 \\times 10^{-4} \\times (3.00 \\times 10^8)^2$',
				'$= 1.67 \\times 10^{13}$ J $= 1.67 \\times 10^{10}$ kJ',
				'the pieces decay later: about 15% more',
				'in all: $1.93 \\times 10^{10}$ kJ per mole'
			],
			{ title: 'Energy from 1 mol of fissions', size: 16, lineH: 46, highlight: 5 }
		),
		gram: panel(
			460,
			50,
			315,
			[
				'carbon: $394 \\div 12.0 = 32.8$ kJ',
				'U-235: $1.93 \\times 10^{10} \\div 235$',
				'$= 8.2 \\times 10^7$ kJ',
				'$\\dfrac{8.2 \\times 10^7}{32.8} = 2.5$ million',
				'1 g of U-235 ≈ 2.5 t of carbon'
			],
			{ title: 'Per gram', size: 16, lineH: 46, highlight: 3 }
		)
	};
}

// ── step 5: chain reaction ──────────────────────────────────────────────────
const CHAINS: Record<string, { rows: number[]; say: string }> = {
	'0.5': { rows: [4, 2, 1, 0, 0], say: 'on average 0.5 more each: it dies out' },
	'1': { rows: [4, 4, 4, 4, 4], say: 'each fission sets off 1 more: it stays steady' },
	'2': { rows: [4, 8, 16, 32, 64], say: 'each fission sets off 2 more: it doubles' }
};

function chain(raw: string) {
	const key = raw in CHAINS ? raw : '2';
	const c = CHAINS[key]!;
	const e: Entities = {};
	c.rows.forEach((n, g) => {
		const y = 90 + g * 60;
		e[`g${g}`] = text(40, y, `gen ${g}`, { size: 15, anchor: 'start', tone: 'muted' });
		e[`c${g}`] = text(745, y, n ? String(n) : 'none', { size: 16, anchor: 'end' });
		for (let i = 0; i < n; i++)
			e[`d${g}_${i}`] = counter(400 - ((n - 1) * 9) / 2 + i * 9, y, { r: 4, tone: 'accent' });
	});
	e.say = text(400, 395, c.say, { size: 18, tone: key === '1' ? 'result' : 'ink' });
	return {
		scene: { entities: e },
		metrics: { rx: 'U-235 fission', dm: '0.186 g/mol', E: E_FIS, k: key }
	};
}

// ── step 6: the reactor ─────────────────────────────────────────────────────
function reactor(): Entities {
	const e: Entities = {
		tank: rect(60, 90, 340, 290, { tone: 'teal', fill: 0.15 }),
		ctrlL: text(230, 65, 'control rods (boron)', { size: 15 }),
		fuelL: text(140, 405, 'fuel rods', { size: 15, tone: 'accent' }),
		waterL: text(320, 405, 'water', { size: 15, tone: 'teal' }),
		info: panel(
			440,
			90,
			335,
			[
				'fuel: uranium oxide pellets',
				'control rods: soak up neutrons',
				'water: slows the neutrons',
				'the heat boils water for steam',
				'held at exactly $k = 1$'
			],
			{ title: 'Reactor', size: 16, lineH: 46, highlight: 4 }
		)
	};
	[100, 180, 260, 340].forEach((x, i) => {
		e[`fuel${i}`] = rect(x, 130, 24, 220, { tone: 'accent', fill: 0.7 });
	});
	[144, 224, 304].forEach((x, i) => {
		e[`ctrl${i}`] = rect(x, 90, 16, 140, { tone: 'ink', fill: 0.8 });
	});
	return e;
}

// ── step 7: fusion ──────────────────────────────────────────────────────────
function fusion(): Entities {
	return {
		...nucleus('d', 80, 120, 30, '1 p', '1 n', 'given'),
		p1: text(145, 120, '+', { size: 24 }),
		...nucleus('t', 215, 120, 34, '1 p', '2 n', 'given'),
		fa: segment(262, 120, 330, 120, { width: 3, arrow: 'end' }),
		...nucleus('he', 400, 120, 36, '2 p', '2 n', 'result'),
		p2: text(465, 120, '+', { size: 24 }),
		fn: neutron('fn', 520, 120, 14),
		fE: text(650, 120, '+ energy', { size: 20, tone: 'result' }),
		dL: text(80, 175, 'hydrogen-2', { size: 15 }),
		tL: text(215, 175, 'hydrogen-3', { size: 15 }),
		heL: text(400, 175, 'helium-4', { size: 15 }),
		fnL: text(520, 175, 'neutron', { size: 15 }),
		work: panel(
			60,
			215,
			680,
			[
				'$\\ce{^{2}_{1}H + ^{3}_{1}H -> ^{4}_{2}He + ^{1}_{0}n}$',
				'before: $2.0141 + 3.0160 = 5.0302$ g; after: $4.0026 + 1.0087 = 5.0113$ g',
				'lost 0.0189 g: $E = 1.89 \\times 10^{-5} \\times (3.00 \\times 10^8)^2 = 1.70 \\times 10^{12}$ J',
				'per gram of fuel: $1.70 \\times 10^9 \\div 5.03 = 3.4 \\times 10^8$ kJ, 4 × fission'
			],
			{ title: 'Mass before and after (per mole)', size: 16, lineH: 40, highlight: 3 }
		)
	};
}

// ── step 8: side by side ────────────────────────────────────────────────────
function compare(): Entities {
	return {
		tab: table(
			40,
			50,
			[
				['', 'fission', 'fusion'],
				['what happens', 'a heavy nucleus splits', 'light nuclei join'],
				['fuel', 'uranium-235', 'hydrogen-2 and -3'],
				['energy per gram', '$8.2 \\times 10^7$ kJ', '$3.4 \\times 10^8$ kJ'],
				['leftovers', 'radioactive pieces', 'helium'],
				['needs', 'a chain of neutrons', 'over 100 million °C'],
				['in use', 'power stations', 'the Sun; experiments']
			],
			{ colW: [200, 260, 260], rowH: 46, size: 16, header: true, highlightRow: 5 }
		),
		why: text(400, 400, 'both nuclei are positive: they must collide very fast to fuse', {
			size: 16,
			tone: 'muted'
		})
	};
}

// ── step 9: recap ───────────────────────────────────────────────────────────
function recapScene(): Entities {
	return {
		e1: text(
			205,
			100,
			'$\\ce{^{1}_{0}n + ^{235}_{92}U -> ^{141}_{56}Ba + ^{92}_{36}Kr + 3 ^{1}_{0}n}$',
			{ size: 15 }
		),
		e1L: text(205, 140, 'fission: a heavy nucleus splits', { size: 15, tone: 'accent' }),
		e2: text(205, 220, '$\\ce{^{2}_{1}H + ^{3}_{1}H -> ^{4}_{2}He + ^{1}_{0}n}$', { size: 17 }),
		e2L: text(205, 260, 'fusion: light nuclei join', { size: 15, tone: 'result' }),
		emc: text(205, 335, '$E = mc^2$', { size: 30 }),
		rules: panel(
			400,
			40,
			380,
			[
				'Fission: a heavy nucleus splits',
				'Fusion: light nuclei join',
				'Tops and bottoms still balance',
				'Lost mass → energy: $E = mc^2$',
				'Millions of times chemical energy',
				'Reactors keep $k = 1$'
			],
			{ title: 'Rules', size: 16, lineH: 48 }
		)
	};
}

const lesson: LessonInput = {
	id: 'fission-and-fusion',
	title: 'Fission and fusion',
	summary:
		'Split every uranium-235 nucleus in one gram and you get as much heat as burning 2.5 tonnes of coal. Weigh the products and find where that energy comes from.',
	level: 'advanced',
	minutes: 10,
	version: 1,
	requires: ['radioactivity'],
	metrics: [
		{ key: 'rx', label: 'Reaction' },
		{ key: 'dm', label: 'Mass lost' },
		{ key: 'E', label: 'Energy' },
		{ key: 'k', label: 'Chain number' }
	],
	goals: [
		{ text: 'Balance a fission equation, keeping $A$ and $Z$ in step', step: 2 },
		{ text: 'Find the mass lost per mole and use $E = mc^2$ to get the energy in kJ/mol', step: 4 },
		{ text: 'Explain a chain reaction and how a reactor holds it at $k = 1$', step: 6 },
		{ text: 'Compare fusion with fission and say why fusion is so hard to do', step: 8 }
	],
	steps: [
		{
			short: 'One gram',
			chapter: 'problem',
			title: 'How can 1 g of uranium match tonnes of coal?',
			body: [
				'India’s nuclear power stations run on uranium. Splitting every uranium-235 nucleus in <b>1 gram</b> gives out as much heat as burning about <b>2.5 tonnes</b> of coal (taken as pure carbon).',
				'That is millions of times more energy per gram than any chemical reaction gives. Where can so much energy come from?'
			],
			callout: {
				kind: 'concept',
				text: 'In a chemical reaction only the outer electrons change partners. Here, as in the last two lessons, the nucleus itself changes.'
			},
			changes: ['+ 1 g of uranium-235', '+ 2.5 tonnes of coal'],
			metrics: { rx: '?', dm: '?', E: '?', k: '?' },
			scene: { entities: puzzle() }
		},
		{
			short: 'Split in two',
			chapter: 'derive',
			title: 'A neutron splits uranium-235',
			body: [
				'In 1938 Otto Hahn and Fritz Strassmann fired slow neutrons at uranium and found barium among the products. Lise Meitner and Otto Frisch explained it: a uranium-235 nucleus <b>takes in a neutron and splits in two</b>, giving out 2 or 3 more neutrons.',
				'This is <b>fission</b>. It is a nuclear equation, so the tops ($A$) and the bottoms ($Z$) balance, as for alpha and beta decay.'
			],
			callout: {
				kind: 'tip',
				text: 'Uranium-235 can split in many ways; barium and krypton is one of them. Every way balances, and each gives out 2 or 3 neutrons.'
			},
			changes: [
				'− pellet and coal',
				'+ a neutron splitting uranium-235',
				'+ the equation, checked'
			],
			metrics: { rx: 'U-235 fission', dm: '?', E: '?', k: '?' },
			scene: { entities: fission() }
		},
		{
			short: 'Weigh it',
			chapter: 'predict',
			title: 'Is any mass lost?',
			body: [
				'Weigh a mole of each substance before and after a mole of these fissions, that is $6.02 \\times 10^{23}$ of them. The nucleons and protons balance. What about the mass?'
			],
			revealBody: [
				'<b>A little less: 235.8666 g.</b> 0.186 g goes missing for every mole of uranium-235 split, about 0.08% of the mass.',
				'Every nucleon is still there. They are held together more tightly in barium and krypton than in uranium, and that shows up as slightly less mass.'
			],
			callout: {
				kind: 'warn',
				text: 'Conservation of mass is still right for chemistry. Burning 12 g of carbon also loses mass, but only $4 \\times 10^{-9}$ g, far too little to weigh. A nuclear change loses tens of millions of times more.'
			},
			changes: [
				'− nuclei and equation',
				'+ masses before and after',
				'~ (after you answer) the mass lost'
			],
			metrics: weigh(false).metrics,
			predict: {
				question: 'Compared with the 236.0526 g before, the products weigh…',
				choices: [
					{
						text: 'exactly the same: mass is always conserved',
						hint: 'In chemistry that holds better than any balance can measure. Add up the After column.'
					},
					{
						text: 'more: 3 neutrons come out',
						hint: 'The 3 neutrons are already in the After column. Add it up.'
					},
					{ text: 'a little less', correct: true },
					{
						text: 'much less: part of the nucleus is destroyed',
						hint: 'Every nucleon is still there: 236 before and 236 after. Only a tiny mass is missing.'
					}
				]
			},
			scene: weigh(false).scene,
			live: ({ revealed }) => weigh(revealed === true)
		},
		{
			short: 'E = mc²',
			chapter: 'derive',
			title: 'Lost mass becomes energy: E = mc²',
			body: [
				'Einstein showed that mass is a form of energy: $E = mc^2$, where $c$ is the speed of light. $c^2$ is enormous, so <b>a tiny mass is a huge energy</b>.',
				'The 0.186 g gives $1.67 \\times 10^{10}$ kJ per mole at the moment of splitting, and the radioactive pieces give about 15% more as they decay. That is about <b>50 million times</b> the 394 kJ from burning a mole of carbon.'
			],
			callout: {
				kind: 'insight',
				text: 'Chemical energy obeys $E = mc^2$ too: the 394 kJ from burning a mole of carbon is the $4 \\times 10^{-9}$ g that goes missing. Nuclear forces are far stronger, so far more mass turns into energy.'
			},
			changes: ['− masses', '+ energy from the lost mass', '+ per gram: uranium against carbon'],
			metrics: { rx: 'U-235 fission', dm: '0.186 g/mol', E: E_FIS, k: '?' },
			scene: { entities: energy() }
		},
		{
			short: 'Chain reaction',
			chapter: 'explore',
			title: 'One fission can set off many more',
			body: [
				'Each fission gives out 2 or 3 neutrons, and each can split another uranium-235 nucleus: a <b>chain reaction</b>. What matters is how many new fissions each fission sets off on average, the <b>chain number</b> $k$.',
				'Switch $k$. Start with 4 fissions: with $k = 2$ they double every generation, with $k = 0.5$ they die away, and with $k = 1$ they stay steady.'
			],
			callout: {
				kind: 'concept',
				text: 'Neutrons that escape from the fuel, or are soaked up by other nuclei, cause no fission. That is why $k$ can be less than the 2 or 3 neutrons each fission gives out.'
			},
			changes: ['− energy working', '+ five generations of fissions', '+ toggle: chain number k'],
			metrics: chain('2').metrics,
			interact: {
				kind: 'toggle',
				key: 'k',
				label: 'Chain number',
				value: '2',
				options: [
					{ value: '0.5', label: '$k = 0.5$' },
					{ value: '1', label: '$k = 1$' },
					{ value: '2', label: '$k = 2$' }
				]
			},
			scene: chain('2').scene,
			live: (v) => chain(String(v.k))
		},
		{
			short: 'Keep it steady',
			chapter: 'insight',
			title: 'A reactor holds the chain at k = 1',
			body: [
				'A power station needs steady heat, so it holds its chain reaction at <b>exactly $k = 1$</b>. <b>Control rods</b> of boron or cadmium soak up spare neutrons: push them in and $k$ drops; pull them out and it rises.',
				'Water (heavy water in most of India’s reactors) slows the neutrons down, because uranium-235 catches slow neutrons best. The heat boils water, and the steam turns a turbine.'
			],
			callout: {
				kind: 'warn',
				text: 'A reactor cannot explode like an atom bomb. Its fuel has far too little uranium-235 (0.7% to a few per cent; a bomb needs over 90%). It can overheat if its cooling fails, so it has many layers of safety.'
			},
			changes: ['− generations', '+ a reactor core', '+ what each part does'],
			metrics: { rx: 'U-235 fission', dm: '0.186 g/mol', E: E_FIS, k: '1' },
			scene: { entities: reactor() }
		},
		{
			short: 'Join together',
			chapter: 'derive',
			title: 'Fusion: joining light nuclei',
			body: [
				'Light nuclei give out energy by <b>joining</b>. Hydrogen-2 (deuterium) and hydrogen-3 (tritium) fuse into helium-4 and a neutron. This is <b>fusion</b>, the kind of reaction that powers the Sun.',
				'Here 0.0189 g goes missing per mole: $1.70 \\times 10^9$ kJ/mol. That is less than fission per mole, but the fuel is so light that <b>per gram, fusion gives about 4 times as much</b>.'
			],
			callout: {
				kind: 'concept',
				text: 'The Sun fuses ordinary hydrogen into helium in several steps. Every second it turns about 4 million tonnes of mass into energy.'
			},
			changes: ['− reactor', '+ hydrogen-2 and hydrogen-3 joining', '+ mass before and after'],
			metrics: {
				rx: 'D–T fusion',
				dm: '0.0189 g/mol',
				E: '$1.70 \\times 10^9$ kJ/mol',
				k: '—'
			},
			scene: { entities: fusion() }
		},
		{
			short: 'Side by side',
			chapter: 'insight',
			title: 'Fission and fusion side by side',
			body: [
				'Fission already makes electricity: India’s first nuclear power station, at Tarapur, started in 1969. Its leftovers are radioactive and must be stored safely for thousands of years.',
				'Fusion gives more per gram and leaves helium, but both nuclei are positive and <b>repel each other</b>. They touch only if they collide extremely fast, in a gas hotter than 100 million °C, held away from any wall by magnets. No power station runs on fusion yet.'
			],
			callout: {
				kind: 'insight',
				text: 'India is a partner in ITER, the giant fusion experiment being built in France. The Sun manages at about 15 million °C because it is huge and dense.'
			},
			changes: ['− fusion working', '+ table comparing fission and fusion'],
			metrics: {
				rx: 'both',
				dm: '0.186 or 0.0189 g/mol',
				E: 'per gram, fusion ≈ 4 × fission',
				k: '—'
			},
			scene: { entities: compare() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li><b>Fission</b>: a slow neutron splits a heavy nucleus such as uranium-235 into two middle-sized nuclei and 2 or 3 neutrons.</li><li><b>Fusion</b>: light nuclei such as hydrogen-2 and hydrogen-3 join to make helium.</li><li>Nuclear equations balance: the tops ($A$) and the bottoms ($Z$).</li><li>The products weigh a little less; the lost mass becomes energy, $E = mc^2$: millions of times more per gram than burning.</li><li>A chain reaction with $k = 1$ runs a reactor; control rods soak up spare neutrons.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: nanomaterials. Back to electrons and bonds: carbon atoms arranged as sheets, tubes and footballs only a few nanometres across.'
			},
			changes: ['− table', '+ the two equations', '+ rules'],
			metrics: { rx: 'both', dm: 'mass → energy', E: '$E = mc^2$', k: '1 in a reactor' },
			scene: { entities: recapScene() }
		}
	],
	quiz: [
		{
			kind: 'number',
			question:
				'Another way uranium-235 splits: $\\ce{^{1}_{0}n + ^{235}_{92}U -> ^{140}_{54}Xe + ^{94}_{38}Sr} + x\\,\\ce{^{1}_{0}n}$. How many neutrons, $x$, are given out?',
			answer: 2,
			unit: 'neutrons',
			explain:
				'The tops balance: $1 + 235 = 140 + 94 + x$, so $x = 2$. The bottoms check: $92 = 54 + 38$.'
		},
		{
			kind: 'choice',
			question: 'What do the control rods in a nuclear reactor do?',
			choices: [
				{ text: 'slow the neutrons down so uranium catches them better' },
				{ text: 'soak up spare neutrons to keep the chain number at 1', correct: true },
				{ text: 'carry the heat to the turbine' },
				{ text: 'add extra uranium-235 when needed' }
			],
			explain:
				'Boron or cadmium rods absorb neutrons: push them in and k drops, pull them out and it rises. Slowing neutrons is the job of the water.'
		},
		{
			kind: 'choice',
			question: 'Why is fusion so hard to make happen on Earth?',
			choices: [
				{ text: 'Hydrogen-2 and hydrogen-3 are radioactive' },
				{ text: 'Fusion gives out less energy per gram than burning coal' },
				{ text: 'The products weigh more than the reactants' },
				{
					text: 'Both nuclei are positive and repel, so they must collide extremely fast',
					correct: true
				}
			],
			explain:
				'Only in a gas hotter than about 100 million °C do the nuclei move fast enough to touch, and that gas must be held away from any wall.'
		}
	]
};

export default lesson;
