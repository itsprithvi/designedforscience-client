import type { Entity, Tone } from '@dfs/engine';
import { spectrum } from '@dfs/kit-chem-2d';
import { counter, panel, polygon, segment, text } from '@dfs/kit-math-2d';
import type { CaseStudyInput } from '../schema';

/*
 * Storyboard: curriculum/cases/firework-colours.md
 * Explains the colours only, never how fireworks are made.
 * Bursts are rings of radial segments in the colour's tone; the energy
 * ladder (as in bohr-model) is two segments with an electron counter and
 * arrows; the photon is an open polygon wave; colours also appear as
 * emission lines on the kit's spectrum strip.
 *
 * Numbers (checked with python3): h = 6.63 × 10⁻³⁴ J s, c = 3.00 × 10⁸ m/s,
 * hc = 1.989 × 10⁻²⁵ J m (as in line-spectra); 1 eV = 1.60 × 10⁻¹⁹ J.
 * Sodium 589 nm: 3.377 × 10⁻¹⁹ J = 2.11 eV. Typical main colours (the
 * strontium, barium and copper glows are bands from small molecules in the
 * flame; one representative wavelength each): strontium red 650 nm:
 * 3.06 × 10⁻¹⁹ J, 1.91 eV; barium green 524 nm: 3.80 × 10⁻¹⁹ J, 2.37 eV;
 * copper blue 440 nm: 4.52 × 10⁻¹⁹ J, 2.83 eV (2.825). Blue/red energy
 * 4.52 / 3.06 = 1.48.
 */

type Entities = Record<string, Entity>;

interface Metal {
	name: string;
	colour: string;
	nm: number;
	J: string;
	eV: number;
	tone: Tone;
}
const METALS: Record<string, Metal> = {
	sodium: { name: 'sodium', colour: 'yellow', nm: 589, J: '3.38', eV: 2.11, tone: 'given' },
	strontium: { name: 'strontium', colour: 'red', nm: 650, J: '3.06', eV: 1.91, tone: 'error' },
	barium: { name: 'barium', colour: 'green', nm: 524, J: '3.80', eV: 2.37, tone: 'result' },
	copper: { name: 'copper', colour: 'blue', nm: 440, J: '4.52', eV: 2.83, tone: 'blue' }
};

/** A firework burst: 12 rays around (cx, cy). */
function burst(id: string, cx: number, cy: number, r: number, tone: Tone): Entities {
	const e: Entities = {};
	for (let i = 0; i < 12; i++) {
		const a = (i * Math.PI) / 6;
		const c = Math.cos(a);
		const s = Math.sin(a);
		e[`${id}r${i}`] = segment(cx + c * r * 0.3, cy + s * r * 0.3, cx + c * r, cy + s * r, {
			tone,
			width: 4
		});
		e[`${id}d${i}`] = counter(cx + c * (r + 9), cy + s * (r + 9), { r: 4, tone });
	}
	return e;
}

const BURSTS: [string, number, number, Tone, string][] = [
	['b0', 140, 150, 'error', 'strontium'],
	['b1', 400, 130, 'result', 'barium'],
	['b2', 660, 150, 'given', 'sodium']
];

// ── Steps 1 and 2: three bursts ────────────────────────────────────────────
function sky(names: boolean): Entities {
	const e: Entities = {};
	BURSTS.forEach(([id, x, y, tone, name]) => {
		Object.assign(e, burst(id, x, y, 80, tone));
		e[`${id}L`] = names
			? text(x, y + 125, name, { size: 18, tone })
			: text(x, y + 125, '?', { size: 26, tone: 'unknown' });
	});
	return e;
}

/** A wavy photon from x0 to x1 about y. */
function photon(x0: number, x1: number, y: number, tone: Tone) {
	const pts: number[] = [];
	for (let x = x0; x <= x1 + 0.01; x += 3)
		pts.push(x, y - 10 * Math.sin(((x - x0) * 2 * Math.PI) / 24));
	return polygon(pts, { open: true, tone, width: 3 });
}

// ── Step 3: the energy ladder for sodium ───────────────────────────────────
function ladder(): Entities {
	return {
		up: segment(80, 120, 300, 120, { width: 4 }),
		upL: text(190, 95, 'upper level', { size: 16, tone: 'muted' }),
		low: segment(80, 330, 300, 330, { width: 4 }),
		lowL: text(190, 360, 'lower level', { size: 16, tone: 'muted' }),
		heat: segment(130, 322, 130, 132, { tone: 'accent', width: 3, dashed: true, arrow: 'end' }),
		heatL: text(120, 225, 'heat lifts it', { size: 15, tone: 'accent', anchor: 'end' }),
		fall: segment(240, 132, 240, 322, { tone: 'given', width: 3, arrow: 'end' }),
		gap: text(230, 225, '2.11 eV', { size: 17, tone: 'given', anchor: 'end' }),
		el: counter(240, 120, { r: 9, tone: 'blue' }),
		ph: photon(320, 420, 225, 'given'),
		phL: text(370, 265, '589 nm', { size: 16, tone: 'given' }),
		work: panel(
			450,
			80,
			325,
			[
				'$E = \\tfrac{hc}{\\lambda}$',
				'$= \\tfrac{1.989 \\times 10^{-25}}{589 \\times 10^{-9}}$',
				'$= 3.38 \\times 10^{-19}$ J',
				'$\\div 1.60 \\times 10^{-19} = 2.11$ eV'
			],
			{ title: 'One sodium photon', size: 18, highlight: 2 }
		)
	};
}

// ── Step 4: choose a metal ─────────────────────────────────────────────────
function metal(key: string) {
	const m = METALS[key] ?? METALS.sodium!;
	const top = 360 - 60 * m.eV;
	return {
		scene: {
			entities: {
				...burst('b', 140, 150, 80, m.tone),
				bL: text(140, 275, `${m.name}: ${m.colour}`, { size: 18, tone: m.tone }),
				up: segment(270, top, 400, top, { width: 4 }),
				low: segment(270, 360, 400, 360, { width: 4 }),
				fall: segment(335, top + 10, 335, 350, { tone: m.tone, width: 3, arrow: 'end' }),
				gap: text(345, (top + 360) / 2, `${m.eV.toFixed(2)} eV`, {
					size: 17,
					tone: m.tone,
					anchor: 'start'
				}),
				scale: text(335, 395, 'gap drawn to scale', { size: 14, tone: 'muted', bold: false }),
				lines: spectrum(470, 80, 300, 50, {
					mode: 'emission',
					lines: [m.nm],
					lineLabels: [`${m.nm}`],
					tick: 100,
					label: `${m.name}: main colour`
				}),
				work: panel(
					470,
					215,
					300,
					[
						`$\\lambda = ${m.nm}$ nm`,
						`$E = \\tfrac{hc}{\\lambda} = ${m.J} \\times 10^{-19}$ J`,
						`$= ${m.eV.toFixed(2)}$ eV`
					],
					{ title: 'One photon', size: 18, highlight: 2 }
				)
			}
		},
		metrics: {
			metal: m.name,
			lam: `${m.nm} nm`,
			E: `${m.J} × 10⁻¹⁹ J (${m.eV.toFixed(2)} eV)`
		}
	};
}

// ── Step 5: strontium, worked ──────────────────────────────────────────────
function strontium(revealed: boolean): Entities {
	return {
		na: panel(
			25,
			60,
			365,
			[
				'$\\lambda = 589 \\times 10^{-9}$ m',
				'$E = \\tfrac{1.989 \\times 10^{-25}}{589 \\times 10^{-9}}$',
				'$= 3.38 \\times 10^{-19}$ J'
			],
			{ title: 'Worked: sodium, 589 nm', size: 18, highlight: 2 }
		),
		sr: panel(
			410,
			60,
			365,
			revealed
				? [
						'$\\lambda = 650 \\times 10^{-9}$ m',
						'$E = \\tfrac{1.989 \\times 10^{-25}}{650 \\times 10^{-9}}$',
						'$= 3.06 \\times 10^{-19}$ J'
					]
				: ['$\\lambda = 650 \\times 10^{-9}$ m', '$E = ?$'],
			{ title: 'Your turn: strontium, 650 nm', size: 18, highlight: revealed ? 2 : 1 }
		),
		hc: text(400, 395, '$hc = 1.989 \\times 10^{-25}$ J m', { size: 17, tone: 'muted' })
	};
}

// ── Step 6: red against blue ───────────────────────────────────────────────
function redBlue(): Entities {
	const sr = METALS.strontium!;
	const cu = METALS.copper!;
	return {
		low: segment(60, 380, 380, 380, { width: 4 }),
		srUp: segment(80, 380 - 60 * sr.eV, 200, 380 - 60 * sr.eV, { width: 4 }),
		srF: segment(140, 390 - 60 * sr.eV, 140, 370, { tone: 'error', width: 3, arrow: 'end' }),
		srL: text(140, 380 - 60 * sr.eV - 25, 'red: 1.91 eV', { size: 16, tone: 'error' }),
		cuUp: segment(240, 380 - 60 * cu.eV, 360, 380 - 60 * cu.eV, { width: 4 }),
		cuF: segment(300, 390 - 60 * cu.eV, 300, 370, { tone: 'blue', width: 3, arrow: 'end' }),
		cuL: text(300, 380 - 60 * cu.eV - 25, 'blue: 2.83 eV', { size: 16, tone: 'blue' }),
		why: panel(
			420,
			90,
			355,
			[
				'blue photon: $4.52 \\times 10^{-19}$ J',
				'red photon: $3.06 \\times 10^{-19}$ J',
				'$4.52 \\div 3.06 = 1.48$',
				'blue needs a bigger drop'
			],
			{ title: 'Why blue is hard', size: 17, highlight: 3 }
		)
	};
}

const RULES = [
	'Heat lifts electrons to higher levels',
	'Falling back gives out one photon',
	'Photon energy $E = hc \\div \\lambda$',
	'Each metal: its own gaps, its own colour',
	'Sodium 589 nm: 2.11 eV'
];

const study: CaseStudyInput = {
	category: 'tech',
	uses: ['line-spectra', 'bohr-model'],
	lesson: {
		id: 'firework-colours',
		title: 'Where firework colours come from',
		summary:
			'Red, green, yellow and the rare blue: each firework colour is the fingerprint of one metal. See how falling electrons paint the sky.',
		level: 'intermediate',
		minutes: 6,
		version: 1,
		requires: [],
		metrics: [
			{ key: 'metal', label: 'Metal' },
			{ key: 'lam', label: 'Wavelength' },
			{ key: 'E', label: 'Photon energy' }
		],
		steps: [
			{
				short: 'Diwali sky',
				chapter: 'problem',
				title: 'Why is each burst its own colour?',
				body: [
					'On Diwali or New Year’s Eve, fireworks burst red, green and yellow. A red burst stays red, and a green one stays green.',
					'Each colour comes from a different metal compound inside the firework. <b>How can a metal make one exact colour of light?</b>'
				],
				callout: {
					kind: 'warn',
					text: 'Fireworks are made and set off only by trained, licensed experts. Never take one apart or try to make one: they can burn and explode without warning.'
				},
				changes: ['+ three firework bursts'],
				metrics: { metal: '?', lam: '?', E: '?' },
				scene: { entities: sky(false) }
			},
			{
				short: 'Your guess',
				chapter: 'predict',
				title: 'Where does the colour come from?',
				body: [
					'A firework burst is a cloud of very hot, glowing material. Its colour is the light it gives out.',
					'What decides which colour you see?'
				],
				revealBody: [
					'<b>The metal’s atoms.</b> Strontium glows red, barium green, sodium yellow and copper blue. Each metal has its own colours, whether it glows in a firework, a lab flame or a star.'
				],
				changes: ['~ (after you answer) each burst gets its metal'],
				metrics: { metal: '?', lam: '?', E: '?' },
				predict: {
					question: 'A firework’s colour comes from…',
					choices: [
						{
							text: 'a coloured dye in the shell',
							hint: 'A dye only colours light that shines on it. In the dark sky there is no light to colour: the burst must make its own light.'
						},
						{
							text: 'how hot it burns: hotter is bluer',
							hint: 'Heat makes things glow, but red and green bursts are about as hot as each other. Something else picks the colour.'
						},
						{ text: 'atoms of a metal, each giving its own colour', correct: true }
					]
				},
				scene: { entities: sky(false) },
				live: ({ revealed }) => (revealed ? { scene: { entities: sky(true) } } : {})
			},
			{
				short: 'Falling electrons',
				chapter: 'derive',
				title: 'Each colour is one fixed energy drop',
				body: [
					'From Bohr’s atom: an electron can have only certain energies, its <b>energy levels</b>. The heat of the burst lifts electrons to a higher level. They fall back at once and give out the difference as one <b>photon</b>.',
					'Sodium’s drop always gives yellow light at 589 nm. Its energy is $E = \\tfrac{hc}{\\lambda} = 3.38 \\times 10^{-19}$ J. In electronvolts (1 eV $= 1.60 \\times 10^{-19}$ J, a tiny unit made for single particles), that is <b>2.11 eV</b>.'
				],
				callout: {
					kind: 'warn',
					text: 'A hotter burst is not a bluer one. Heat only lifts the electrons; the size of the drop, fixed by the metal, sets the colour. That is why the metal, not the temperature, decides.'
				},
				changes: ['− the bursts', '+ sodium’s energy ladder', '+ a photon', '+ the working'],
				metrics: { metal: 'sodium', lam: '589 nm', E: '3.38 × 10⁻¹⁹ J (2.11 eV)' },
				scene: { entities: ladder() }
			},
			{
				short: 'Pick a metal',
				chapter: 'explore',
				title: 'A bigger drop gives a bluer colour',
				body: [
					'Switch between four metals. Watch the size of the energy drop, the line on the spectrum and the photon energy.',
					'Red has the smallest drop and the longest wavelength. Blue has the biggest drop and the shortest wavelength. Each metal has its own drops, so its own colour.'
				],
				callout: {
					kind: 'concept',
					text: 'In a hot burst, strontium, barium and copper glow partly as tiny molecules containing the metal, so their colours are narrow bands rather than single lines. The wavelengths here are typical main colours. That is also why copper looks green-blue in a plain lab flame test, but deep blue in a firework, where it glows as copper chloride.'
				},
				changes: ['− the ladder', '+ one metal’s burst, energy drop and line', '+ metal toggle'],
				metrics: metal('sodium').metrics,
				interact: {
					kind: 'toggle',
					key: 'metal',
					label: 'Metal',
					value: 'sodium',
					options: [
						{ value: 'sodium', label: 'sodium' },
						{ value: 'strontium', label: 'strontium' },
						{ value: 'barium', label: 'barium' },
						{ value: 'copper', label: 'copper' }
					]
				},
				scene: metal('sodium').scene,
				live: (vars) => metal(String(vars.metal))
			},
			{
				short: 'Your turn',
				chapter: 'technique',
				title: 'The energy of a strontium red photon',
				body: [
					'On the left is the working for sodium’s yellow light. Strontium’s red is at about 650 nm. Follow the same steps: what is the energy of one photon, in units of $10^{-19}$ J?'
				],
				revealBody: [
					'$E = \\tfrac{1.989 \\times 10^{-25}}{650 \\times 10^{-9}} = 3.06 \\times 10^{-19}$ J, or 1.91 eV. Less than sodium’s, because red has the longer wavelength.'
				],
				changes: ['− the toggle', '+ worked example for sodium', '+ a blank for strontium'],
				metrics: { metal: 'strontium', lam: '650 nm', E: '?' },
				interact: {
					kind: 'input',
					prompt: 'One strontium photon carries … × 10⁻¹⁹ J.',
					answer: 3.06,
					tolerance: 0.03,
					hints: [
						{
							values: [3.38],
							text: 'That is sodium’s photon. Use strontium’s wavelength, 650 nm.'
						},
						{
							values: [1.91],
							text: 'That is the energy in eV. The question asks for units of $10^{-19}$ J.'
						},
						{
							values: [4.62, 4.61],
							text: 'That is the frequency, in units of $10^{14}$ Hz. Divide $hc$ by the wavelength instead.'
						}
					],
					otherHint: 'Divide $1.989 \\times 10^{-25}$ by $650 \\times 10^{-9}$.'
				},
				scene: { entities: strontium(false) },
				live: ({ revealed }) =>
					revealed
						? {
								scene: { entities: strontium(true) },
								metrics: { metal: 'strontium', lam: '650 nm', E: '3.06 × 10⁻¹⁹ J (1.91 eV)' }
							}
						: {}
			},
			{
				short: 'The rare blue',
				chapter: 'insight',
				title: 'Why blue fireworks are rare',
				body: [
					'A blue photon carries about 1.5 times the energy of a red one: $4.52 \\div 3.06 = 1.48$. So blue needs a <b>bigger energy drop</b>.',
					'The copper-containing molecule that gives a good blue falls apart if the burst gets too hot, and then the blue fades to white. That is why a deep blue is the hardest firework colour, and why you see fewer of them.'
				],
				callout: {
					kind: 'insight',
					text: 'Astronomers read the same fingerprints in starlight. The yellow line at 589 nm tells them there is sodium in the Sun.'
				},
				changes: ['− the worked example', '+ the red and blue drops side by side'],
				metrics: { metal: 'copper', lam: '440 nm', E: '4.52 × 10⁻¹⁹ J (2.83 eV)' },
				scene: { entities: redBlue() }
			},
			{
				short: 'Recap',
				chapter: 'recap',
				title: 'Recap',
				body: [
					'<ul class="takeaways"><li>A firework’s colour is light given out by the atoms of one metal, not a dye.</li><li>Heat lifts electrons to higher energy levels; each fall back gives out one photon.</li><li>Photon energy $E = \\tfrac{hc}{\\lambda}$: sodium’s 589 nm photon carries $3.38 \\times 10^{-19}$ J, 2.11 eV.</li><li>Strontium red, barium green, sodium yellow, copper blue: bigger drop, bluer light.</li><li>Chemistry used: line spectra; Bohr’s energy levels.</li></ul>'
				],
				callout: {
					kind: 'insight',
					text: 'The same rule explains a sodium street lamp’s orange-yellow glow and the colours of a gas flame test in the lab.'
				},
				changes: ['− the drops', '+ the bursts, named', '+ the rules'],
				metrics: { metal: 'four metals', lam: '650, 589, 524, 440 nm', E: '1.91 to 2.83 eV' },
				scene: {
					entities: {
						...burst('b0', 130, 130, 70, 'error'),
						b0L: text(130, 230, 'strontium', { size: 17, tone: 'error' }),
						...burst('b1', 130, 320, 50, 'result'),
						b1L: text(130, 405, 'barium', { size: 17, tone: 'result' }),
						...burst('b2', 310, 210, 60, 'given'),
						b2L: text(310, 310, 'sodium', { size: 17, tone: 'given' }),
						rules: panel(420, 80, 355, RULES, { title: 'Rules', size: 16 })
					}
				}
			}
		]
	}
};

export default study;
