import type { Entity, Tone } from '@dfs/engine';
import {
	axes,
	circle,
	counter,
	panel,
	plot,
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
 * Storyboard: curriculum/18-modern-chemistry/05-radioactivity.md
 * Nuclear equations (A top, Z bottom), all checked:
 *   Am-241 → Np-237 + α: 241 = 237 + 4, 95 = 93 + 2.
 *   C-14 → N-14 + β: 14 = 14 + 0, 6 = 7 + (−1).   n → p + e: 1 = 1 + 0, 0 = 1 − 1.
 *   U-238 →α Th-234 →β Pa-234 →β U-234: Z 92 → 90 → 91 → 92.
 *   Th-232 → Pb-208: (232 − 208)/4 = 6 α; Z 90 − 12 = 78, needs 82, so 4 β.
 * Band of stability drawn as N ≈ Z + 0.0064 Z² (fits Fe-56 N = 30, Pb-208 N ≈ 125).
 */

type Entities = Record<string, Entity>;

// ── step 1: the smoke alarm ─────────────────────────────────────────────────
function puzzle(): Entities {
	return {
		alarm: circle(170, 200, 95, { tone: 'muted' }),
		alarmIn: circle(170, 200, 60, { tone: 'muted', dashed: true }),
		src: rect(150, 185, 40, 30, { tone: 'teal', fill: 0.6 }),
		alarmL: text(170, 330, 'smoke alarm', { size: 17 }),
		alarmL2: text(170, 360, 'a speck of americium inside', { size: 15, tone: 'muted' }),
		am: text(440, 190, '$\\ce{^{241}_{95}Am}$', { size: 34 }),
		amL: text(440, 250, '95 protons, 146 neutrons', { size: 15, tone: 'muted' }),
		arr: segment(500, 190, 590, 190, { width: 3, arrow: 'end' }),
		arrL: text(545, 160, 'centuries', { size: 14, tone: 'muted' }),
		np: text(670, 190, 'neptunium', { size: 22, tone: 'accent' }),
		q: text(560, 330, 'A new element? How?', { size: 20, tone: 'unknown' })
	};
}

// ── step 2: alpha, beta, gamma ──────────────────────────────────────────────
interface Kind {
	key: string;
	name: string;
	what: string;
	symbol: string;
	charge: string;
	stopX: number;
	stop: string;
	tone: Tone;
}
const KINDS: Kind[] = [
	{
		key: 'a',
		name: 'alpha (α)',
		what: '2 protons + 2 neutrons: a helium nucleus',
		symbol: '$\\ce{^{4}_{2}He}$',
		charge: '+2',
		stopX: 296,
		stop: 'paper',
		tone: 'error'
	},
	{
		key: 'b',
		name: 'beta (β)',
		what: 'a fast electron, thrown out of the nucleus',
		symbol: '$\\ce{^{0}_{-1}e}$',
		charge: '−1',
		stopX: 440,
		stop: 'a few mm of aluminium',
		tone: 'blue'
	},
	{
		key: 'g',
		name: 'gamma (γ)',
		what: 'a flash of very high-energy light',
		symbol: '$\\gamma$',
		charge: '0',
		stopX: 760,
		stop: 'only weakened by thick lead',
		tone: 'unknown'
	}
];

function kinds(raw: string) {
	const k = KINDS.find((x) => x.key === raw) ?? KINDS[0]!;
	const gamma = k.key === 'g';
	const e: Entities = {
		srcBox: rect(40, 225, 50, 40, { tone: 'teal', fill: 0.6 }),
		srcL: text(65, 290, 'source', { size: 15, tone: 'muted' }),
		paper: rect(296, 190, 6, 110, { tone: 'muted', fill: 0.4 }),
		al: rect(440, 190, 14, 110, { tone: 'muted', fill: 0.7 }),
		pb: rect(590, 190, 50, 110, { tone: 'ink', fill: 0.75 }),
		paperL: text(299, 325, 'paper', { size: 15 }),
		alL: text(447, 325, 'aluminium', { size: 15 }),
		alL2: text(447, 348, '3 mm', { size: 14, tone: 'muted' }),
		pbL: text(615, 325, 'lead', { size: 15 }),
		pbL2: text(615, 348, 'several cm', { size: 14, tone: 'muted' }),
		ray: segment(95, 245, gamma ? 585 : k.stopX - 4, 245, {
			width: 4,
			arrow: 'end',
			tone: k.tone
		}),
		rayOut: segment(645, 245, 760, 245, {
			width: 2,
			arrow: 'end',
			tone: k.tone,
			dashed: true,
			alpha: gamma ? 1 : 0
		}),
		k1: text(400, 50, `${k.name}  ${k.symbol}`, { size: 22, tone: k.tone }),
		k2: text(400, 95, k.what, { size: 17 }),
		k3: text(400, 135, `charge ${k.charge}`, { size: 16, tone: 'muted' }),
		k4: text(400, 400, `stopped by: ${k.stop}`, { size: 17, tone: k.tone })
	};
	return {
		scene: { entities: e },
		metrics: { rad: k.name, A: '?', Z: '?', el: '?' }
	};
}

// ── nucleus picture ─────────────────────────────────────────────────────────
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
		[`${id}p`]: text(x, y - 12, p, { size: 15 }),
		[`${id}n`]: text(x, y + 12, n, { size: 15 })
	};
}

// ── step 3: alpha decay of americium ────────────────────────────────────────
function alphaDecay(): Entities {
	return {
		eq: text(400, 55, '$\\ce{^{241}_{95}Am -> ^{237}_{93}Np + ^{4}_{2}He}$', { size: 26 }),
		...nucleus('am', 110, 200, 55, '95 p', '146 n', 'given'),
		arr: segment(180, 200, 240, 200, { width: 3, arrow: 'end' }),
		...nucleus('np', 310, 200, 54, '93 p', '144 n', 'accent'),
		plus: text(385, 200, '+', { size: 24 }),
		...nucleus('he', 440, 200, 32, '2 p', '2 n', 'error'),
		amL: text(110, 280, 'americium', { size: 15 }),
		npL: text(310, 280, 'neptunium', { size: 15 }),
		heL: text(440, 280, 'alpha', { size: 15 }),
		work: panel(
			500,
			110,
			280,
			['top: $241 = 237 + 4$', 'bottom: $95 = 93 + 2$', '$Z = 93$: neptunium'],
			{ title: 'Both rows balance', size: 16, lineH: 44, highlight: 2 }
		)
	};
}

// ── step 4: beta decay of carbon-14 ─────────────────────────────────────────
function betaDecay(revealed: boolean) {
	const e: Entities = {
		eq: text(
			400,
			55,
			revealed
				? '$\\ce{^{14}_{6}C -> ^{14}_{7}N + ^{0}_{-1}e}$'
				: '$\\ce{^{14}_{6}C -> ? + ^{0}_{-1}e}$',
			{ size: 26 }
		),
		...nucleus('c', 150, 220, 50, '6 p', '8 n', 'given'),
		cL: text(150, 300, 'carbon-14', { size: 15 }),
		arr: segment(220, 220, 300, 220, { width: 3, arrow: 'end' })
	};
	if (revealed) {
		Object.assign(e, nucleus('nn', 370, 220, 50, '7 p', '7 n', 'blue'));
		e.nnL = text(370, 300, 'nitrogen-14', { size: 15, tone: 'blue' });
		e.inside = panel(
			470,
			140,
			310,
			[
				'$\\ce{^{1}_{0}n -> ^{1}_{1}p + ^{0}_{-1}e}$',
				'top: $14 = 14 + 0$',
				'bottom: $6 = 7 + (-1)$'
			],
			{ title: 'Inside the nucleus', size: 16, lineH: 44 }
		);
	} else {
		e.q = text(370, 220, '?', { size: 34, tone: 'unknown' });
	}
	return {
		scene: { entities: e },
		metrics: {
			rad: 'beta (β)',
			A: revealed ? '14 → 14' : '14 → ?',
			Z: revealed ? '6 → 7' : '6 → ?',
			el: revealed ? 'carbon → nitrogen' : 'carbon → ?'
		}
	};
}

// ── step 5: the band of stability ───────────────────────────────────────────
const F: Frame = { x: 70, y: 40, w: 330, h: 340, xmin: 0, xmax: 100, ymin: 0, ymax: 150 };
const bandN = (z: number) => z + 0.0064 * z * z;

interface Nuc {
	name: string;
	z: number;
	n: number;
	sym: string;
	verdict: string;
	why: string;
	tone: Tone;
	decay: string;
}
const NUCS: Nuc[] = [
	{
		name: 'carbon-12',
		z: 6,
		n: 6,
		sym: '$\\ce{^{12}_{6}C}$',
		verdict: 'stable',
		why: 'in the band',
		tone: 'result',
		decay: 'none'
	},
	{
		name: 'carbon-14',
		z: 6,
		n: 8,
		sym: '$\\ce{^{14}_{6}C}$',
		verdict: 'beta decay',
		why: 'too many neutrons',
		tone: 'blue',
		decay: 'β'
	},
	{
		name: 'iron-56',
		z: 26,
		n: 30,
		sym: '$\\ce{^{56}_{26}Fe}$',
		verdict: 'stable',
		why: 'in the band',
		tone: 'result',
		decay: 'none'
	},
	{
		name: 'cobalt-60',
		z: 27,
		n: 33,
		sym: '$\\ce{^{60}_{27}Co}$',
		verdict: 'beta decay',
		why: 'one neutron more than cobalt-59',
		tone: 'blue',
		decay: 'β'
	},
	{
		name: 'lead-208',
		z: 82,
		n: 126,
		sym: '$\\ce{^{208}_{82}Pb}$',
		verdict: 'stable',
		why: 'the heaviest stable nucleus',
		tone: 'result',
		decay: 'none'
	},
	{
		name: 'uranium-238',
		z: 92,
		n: 146,
		sym: '$\\ce{^{238}_{92}U}$',
		verdict: 'alpha decay',
		why: 'too big: beyond the band',
		tone: 'error',
		decay: 'α'
	}
];

function band() {
	const lo: number[] = [];
	const hi: number[] = [];
	for (let z = 1; z <= 83; z += 2) {
		const w = 1.5 + 0.04 * z;
		lo.push(z, bandN(z) - w);
		hi.push(z, bandN(z) + w);
	}
	const pts: number[] = [...lo];
	for (let i = hi.length - 2; i >= 0; i -= 2) pts.push(hi[i]!, hi[i + 1]!);
	return pts;
}

function stability(raw: number) {
	const i = Math.min(5, Math.max(0, Math.round(raw)));
	const nu = NUCS[i]!;
	const ratio = (nu.n / nu.z).toFixed(2);
	return {
		scene: {
			entities: {
				ax: axes(F, { xstep: 20, ystep: 50, xlabel: 'protons, Z', ylabel: 'neutrons, N' }),
				band: polygon(band(), { frame: F, tone: 'result', fill: 0.3 }),
				nz: plot(F, [0, 0, 100, 100], { tone: 'muted', width: 1.5, dashed: true }),
				nzL: text(365, 205, '$N = Z$', { size: 15, tone: 'muted' }),
				dot: point(F, nu.z, nu.n, { tone: nu.tone, r: 8 }),
				n1: text(600, 70, nu.sym, { size: 30 }),
				n2: text(600, 125, nu.name, { size: 18 }),
				n3: text(600, 165, `${nu.z} protons, ${nu.n} neutrons`, { size: 16 }),
				n4: text(600, 200, `neutrons per proton: ${ratio}`, { size: 16, tone: 'muted' }),
				n5: text(600, 260, nu.verdict, { size: 21, tone: nu.tone }),
				n6: text(600, 300, nu.why, { size: 16 }),
				bandL: text(600, 390, 'green band: stable nuclei', { size: 15, tone: 'result' })
			}
		},
		metrics: {
			rad: nu.decay,
			A: String(nu.z + nu.n),
			Z: String(nu.z),
			el: nu.name
		}
	};
}

// ── step 6: a decay chain ───────────────────────────────────────────────────
function chain(revealed: boolean) {
	return {
		scene: {
			entities: {
				worked: panel(
					25,
					50,
					365,
					[
						'$\\ce{^{238}_{92}U ->[\\alpha] ^{234}_{90}Th}$',
						'$\\ce{->[\\beta] ^{234}_{91}Pa ->[\\beta] ^{234}_{92}U}$',
						'only α changes $A$: by 4 each',
						'each α: $Z - 2$; each β: $Z + 1$'
					],
					{ title: 'Worked: uranium-238, three steps', size: 16, lineH: 48 }
				),
				turn: panel(
					410,
					50,
					365,
					revealed
						? [
								'$\\ce{^{232}_{90}Th -> ... -> ^{208}_{82}Pb}$',
								'$A$: $232 - 208 = 24 = 6 \\times 4$',
								'6 α: $Z = 90 - 12 = 78$',
								'to reach 82: 4 β'
							]
						: ['$\\ce{^{232}_{90}Th -> ... -> ^{208}_{82}Pb}$', 'how many α?', 'how many β?'],
					{ title: 'Your turn: thorium-232', size: 16, lineH: 48, highlight: revealed ? 2 : -1 }
				)
			}
		},
		metrics: {
			rad: revealed ? '6 α, 4 β' : '? α, ? β',
			A: '232 → 208',
			Z: '90 → 82',
			el: 'thorium → lead'
		}
	};
}

// ── step 7: ionising and safety ─────────────────────────────────────────────
function safety(): Entities {
	return {
		tab: table(
			40,
			60,
			[
				['', 'ionising', 'stopped by', 'used for'],
				['alpha', 'strongly', 'paper, skin', 'smoke alarms'],
				['beta', 'medium', 'a few mm Al', 'thickness gauges'],
				['gamma', 'weakly', 'thick lead', 'sterilising, cancer']
			],
			{ colW: [110, 140, 200, 270], rowH: 48, size: 16 }
		),
		t1: text(400, 310, 'Outside the body: alpha is stopped by dead skin.', { size: 16 }),
		t2: text(400, 345, 'Inside (breathed in or swallowed): alpha does the most harm.', {
			size: 16,
			tone: 'error'
		})
	};
}

// ── step 8: recap ───────────────────────────────────────────────────────────
function recapScene(): Entities {
	return {
		e1: text(200, 90, '$\\ce{^{241}_{95}Am -> ^{237}_{93}Np + ^{4}_{2}He}$', { size: 18 }),
		e1L: text(200, 125, 'alpha: $A - 4$, $Z - 2$', { size: 15, tone: 'error' }),
		e2: text(200, 200, '$\\ce{^{14}_{6}C -> ^{14}_{7}N + ^{0}_{-1}e}$', { size: 18 }),
		e2L: text(200, 235, 'beta: $A$ same, $Z + 1$', { size: 15, tone: 'blue' }),
		e3: text(200, 310, 'gamma: $A$ and $Z$ unchanged', { size: 16, tone: 'unknown' }),
		rules: panel(
			400,
			40,
			380,
			[
				'Unstable nuclei decay by themselves',
				'Top and bottom numbers balance',
				'Too many neutrons → β',
				'Too big ($Z > 83$) → α',
				'α paper, β aluminium, γ lead',
				'Exposed ≠ radioactive'
			],
			{ title: 'Rules', size: 16, lineH: 48 }
		)
	};
}

const lesson: LessonInput = {
	id: 'radioactivity',
	title: 'Radioactive decay: alpha, beta, gamma',
	summary:
		'A smoke alarm holds a speck of americium that is slowly turning into neptunium. See how a nucleus can change element, and balance the nuclear equations that track it.',
	level: 'advanced',
	minutes: 10,
	version: 1,
	requires: ['isotopes'],
	metrics: [
		{ key: 'rad', label: 'Radiation' },
		{ key: 'A', label: 'Mass number A' },
		{ key: 'Z', label: 'Atomic number Z' },
		{ key: 'el', label: 'Element' }
	],
	goals: [
		{ text: 'Say what alpha, beta and gamma radiation are and what stops each one', step: 2 },
		{ text: 'Balance alpha and beta decay equations, keeping $A$ and $Z$ in step', step: 4 },
		{ text: 'Use the band of stability to predict whether a nucleus decays, and how', step: 5 },
		{ text: 'Count the alpha and beta decays in a decay chain', step: 6 }
	],
	steps: [
		{
			short: 'A changing element',
			chapter: 'problem',
			title: 'How can americium turn into neptunium?',
			body: [
				'Many home smoke alarms hold a speck of <b>americium-241</b>. Over the centuries, its atoms slowly turn into atoms of <b>neptunium</b>, a different element.',
				'In every chemical reaction you have met, atoms keep their element: they only swap partners. So how can one element turn into another?'
			],
			callout: {
				kind: 'concept',
				text: 'The americium is sealed in, and what it gives out is stopped by a few cm of air and the case, so an alarm on the ceiling is safe. Never open one.'
			},
			changes: ['+ smoke alarm with americium', '+ americium-241 → neptunium'],
			metrics: { rad: '?', A: '241 → ?', Z: '95 → ?', el: 'americium → neptunium' },
			scene: { entities: puzzle() }
		},
		{
			short: 'Three kinds',
			chapter: 'explore',
			title: 'What comes out of an unstable nucleus',
			body: [
				'Some nuclei are unstable: sooner or later, all by themselves, they throw out radiation and change. This is <b>radioactive decay</b>. Chemistry can’t speed it up or stop it, because it happens in the nucleus, not among the electrons.',
				'There are three common kinds. Switch between them to see what each one is, and what stops it.'
			],
			callout: {
				kind: 'tip',
				text: 'The heavier and more highly charged the radiation, the sooner it is stopped: alpha by paper, beta by a few mm of aluminium, gamma only weakened by thick lead.'
			},
			changes: [
				'− smoke alarm',
				'+ a source, paper, aluminium and lead',
				'+ toggle: alpha, beta, gamma'
			],
			metrics: kinds('a').metrics,
			interact: {
				kind: 'toggle',
				key: 'kind',
				label: 'Radiation',
				value: 'a',
				options: [
					{ value: 'a', label: 'Alpha' },
					{ value: 'b', label: 'Beta' },
					{ value: 'g', label: 'Gamma' }
				]
			},
			scene: kinds('a').scene,
			live: (v) => kinds(String(v.kind))
		},
		{
			short: 'Alpha decay',
			chapter: 'derive',
			title: 'Balance the americium equation',
			body: [
				'Americium-241 gives out an alpha particle: 2 protons and 2 neutrons leave the nucleus together. In a nuclear equation each nucleus is written with its mass number $A$ on top and its atomic number $Z$ underneath.',
				'Nothing is lost, so <b>the tops balance and the bottoms balance</b>. $A$ goes down by 4: $241 - 4 = 237$. $Z$ goes down by 2: $95 - 2 = 93$. Element 93 is neptunium: the americium has become a new element.'
			],
			callout: {
				kind: 'insight',
				text: 'The element is fixed by $Z$, the number of protons. Change the protons and you change the element. Only nuclear changes can do that.'
			},
			changes: [
				'− barriers and toggle',
				'+ the alpha decay equation',
				'+ the nuclei before and after',
				'+ working: tops and bottoms'
			],
			metrics: { rad: 'alpha (α)', A: '241 → 237', Z: '95 → 93', el: 'americium → neptunium' },
			scene: { entities: alphaDecay() }
		},
		{
			short: 'Beta decay',
			chapter: 'predict',
			title: 'Carbon-14 gives out a beta electron. What is left?',
			body: [
				'Carbon-14 (6 protons, 8 neutrons) is a beta emitter: its nucleus throws out a fast electron, written $\\ce{^{0}_{-1}e}$ because its mass is tiny and its charge is −1. What does the carbon-14 become?'
			],
			revealBody: [
				'<b>Nitrogen-14.</b> Inside the nucleus, a neutron turns into a proton and an electron, and the electron is thrown out. $A$ stays 14; $Z$ goes up from 6 to 7.',
				'Check the bottoms: $6 = 7 + (-1)$. They balance, so losing a negative particle <b>raises</b> $Z$.'
			],
			callout: {
				kind: 'warn',
				text: 'The beta electron comes from the nucleus, not from the electron shells. Losing a shell electron makes an ion of the same element; beta decay makes a new element.'
			},
			changes: [
				'− americium equation',
				'+ carbon-14 and a beta electron',
				'~ (after you answer) nitrogen-14 and what happens inside'
			],
			metrics: betaDecay(false).metrics,
			predict: {
				question: 'After giving out the beta electron, carbon-14 becomes…',
				choices: [
					{
						text: 'carbon-13: it lost a particle, so its mass dropped',
						hint: 'An electron has almost no mass: the top number stays 14.'
					},
					{
						text: 'boron-14: it lost a charge, so $Z$ went down',
						hint: 'It lost a negative charge. Balance the bottoms: $6 = Z + (-1)$, so $Z = 7$.'
					},
					{ text: 'nitrogen-14', correct: true },
					{
						text: 'a $\\ce{C+}$ ion: it lost one of its electrons',
						hint: 'That would be a shell electron. A beta electron is made in, and thrown out of, the nucleus.'
					}
				]
			},
			scene: betaDecay(false).scene,
			live: ({ revealed }) => betaDecay(revealed === true)
		},
		{
			short: 'Band of stability',
			chapter: 'explore',
			title: 'Which nuclei decay, and how?',
			body: [
				'Plot every stable nucleus by its protons and neutrons and they fall in a narrow <b>band of stability</b>. Light ones have about one neutron per proton; heavy ones need about 1.5, because the extra neutrons help hold the protons together against their repulsion.',
				'A nucleus <b>above</b> the band has too many neutrons, so it decays by beta: a neutron becomes a proton. A nucleus <b>beyond</b> the band (more than 83 protons) is too big, so it sheds alpha particles. Slide through the nuclei.'
			],
			callout: {
				kind: 'concept',
				text: 'Nuclei below the band, with too few neutrons, do the opposite: a proton becomes a neutron. That kind of decay is used in hospital PET scans.'
			},
			changes: [
				'− carbon-14 decay',
				'+ chart of neutrons against protons, with the band',
				'+ slider: nucleus'
			],
			metrics: stability(1).metrics,
			interact: {
				kind: 'slider',
				controls: [{ key: 'i', label: 'Nucleus', min: 0, max: 5, step: 1, value: 1 }]
			},
			scene: stability(1).scene,
			live: (v) => stability(Number(v.i))
		},
		{
			short: 'Your turn',
			chapter: 'technique',
			title: 'Thorium-232 decays, step by step, to lead-208',
			body: [
				'Heavy nuclei decay in a chain of alpha and beta steps until they reach a stable one. Thorium-232 ($Z = 90$) ends as lead-208 ($Z = 82$). How many alpha particles are given out along the way?'
			],
			revealBody: [
				'Only alpha changes $A$, by 4 each time: $232 - 208 = 24$, so <b>6 alphas</b>.',
				'Six alphas lower $Z$ by 12, to 78. Lead is 82, so 4 betas must have raised it by 4. The chain gives out 6 α and 4 β.'
			],
			callout: {
				kind: 'tip',
				text: 'Always count alphas first, from the change in $A$. Then use $Z$ to find the betas.'
			},
			changes: [
				'− chart and slider',
				'+ worked example: uranium-238',
				'+ your turn: thorium-232',
				'~ (after you answer) the count fills in'
			],
			metrics: chain(false).metrics,
			interact: {
				kind: 'input',
				prompt: 'The chain gives out … alpha particles.',
				answer: 6,
				tolerance: 0,
				hints: [
					{ values: [24], text: '24 is the drop in $A$. Each alpha carries away 4 of it.' },
					{
						values: [4],
						text: 'That is the number of betas. Count alphas from the change in $A$: $232 - 208$.'
					},
					{
						values: [8],
						text: '8 is the drop in $Z$, but betas raise $Z$ too. Use $A$: only alphas change it.'
					}
				],
				otherHint: 'Each alpha lowers $A$ by 4 and betas don’t change $A$. Divide $232 - 208$ by 4.'
			},
			scene: chain(false).scene,
			live: ({ revealed }) => chain(revealed === true)
		},
		{
			short: 'Danger and use',
			chapter: 'insight',
			title: 'Strongly ionising, weakly penetrating',
			body: [
				'Radiation is harmful because it <b>ionises</b>: it knocks electrons off atoms in its path, which can damage the molecules in living cells. Alpha ionises most strongly, so it uses up its energy fastest and travels least far.',
				'So an alpha source outside the body is stopped by the dead outer layer of skin, but radon gas or polonium breathed in or swallowed does great harm. Gamma passes through, which makes it useful for sterilising medical tools and treating cancer.'
			],
			callout: {
				kind: 'warn',
				text: 'Being hit by radiation does not make you radioactive. Only taking radioactive atoms into or onto your body (contamination) does.'
			},
			changes: [
				'− decay chains',
				'+ table: ionising, stopped by, used for',
				'+ inside versus outside the body'
			],
			metrics: { rad: 'α, β, γ', A: '—', Z: '—', el: '—' },
			scene: { entities: safety() }
		},
		{
			short: 'Recap',
			chapter: 'recap',
			title: 'Recap',
			body: [
				'<ul class="takeaways"><li>Unstable nuclei decay by themselves, giving out <b>alpha</b> ($\\ce{^{4}_{2}He}$), <b>beta</b> ($\\ce{^{0}_{-1}e}$) or <b>gamma</b> (high-energy light).</li><li>In a nuclear equation the tops ($A$) balance and the bottoms ($Z$) balance.</li><li>Alpha: $A - 4$, $Z - 2$. Beta: $A$ same, $Z + 1$ (a neutron becomes a proton). Gamma: no change.</li><li>Above the band of stability (too many neutrons) → beta; beyond it ($Z > 83$) → alpha.</li><li>Alpha is stopped by paper, beta by a few mm of aluminium; gamma is only weakened by thick lead.</li></ul>'
			],
			callout: {
				kind: 'next',
				text: 'Next: you can’t say when one nucleus will decay, but you can say exactly how long it takes for half of them. That clock dates ancient bones.'
			},
			changes: ['− table', '+ the two decay equations', '+ rules'],
			metrics: { rad: 'α, β, γ', A: 'balances', Z: 'balances', el: 'changes with $Z$' },
			scene: { entities: recapScene() }
		}
	],
	quiz: [
		{
			kind: 'choice',
			question: 'Radium-226 (Z = 88) gives out an alpha particle. What does it become?',
			choices: [
				{ text: 'mass number 222, Z = 86 (radon)', correct: true },
				{ text: 'mass number 226, Z = 89 (actinium)' },
				{ text: 'mass number 224, Z = 87 (francium)' },
				{ text: 'mass number 222, Z = 88 (radium)' }
			],
			explain:
				'Alpha decay takes 4 off the mass number and 2 off the atomic number: $226 - 4 = 222$, $88 - 2 = 86$.'
		},
		{
			kind: 'number',
			question:
				'Uranium-238 decays in a chain of steps to lead-206. How many alpha particles are given out along the way?',
			answer: 8,
			unit: 'alpha particles',
			explain: 'Only alpha changes the mass number, by 4 each: $(238 - 206) \\div 4 = 8$.'
		},
		{
			kind: 'choice',
			question:
				'Which kind of radiation is stopped by a sheet of paper or the outer layer of skin?',
			choices: [
				{ text: 'gamma' },
				{ text: 'beta' },
				{ text: 'alpha', correct: true },
				{ text: 'all three' }
			],
			explain:
				'Alpha ionises most strongly, so it uses up its energy fastest and travels least far.'
		}
	]
};

export default lesson;
