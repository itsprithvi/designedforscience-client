import type { Entity } from '@dfs/engine';
import { circle, counter, panel, polygon, rect, segment, text } from '@dfs/kit-math-2d';
import type { CaseStudyInput } from '../schema';

/*
 * Big idea: E = mc², simplified.
 * No physics kit: the scales are built from `segment`s (beam, strings, pans)
 * and a `polygon` stand, with items as `counter`s placed on the tilted pans
 * (the math-2d `balance` only draws cubes); nuclei are `counter`s (protons
 * red with "+", neutrons muted) as in the mass-energy lesson; the Sun is a
 * filled `circle` with ray `segment`s; light leaving is an open `polygon`
 * zigzag. Ids stay fixed (beam, panL, panR, n0…n3, sun…) so things move.
 *
 * Numbers (checked with python3), c = 3.00e8 m/s, c² = 9.0e16 J/kg:
 * 1 g → 9.0e13 J = 2.5e7 kWh. 1 kWh = 3.6e6 J → 4.0e-11 kg = 40 ng.
 * 1 kg of water, 4180 J per °C: ΔT = 80 °C → 334 kJ → 3.7e-12 kg = 3.7 ng.
 * Phone battery about 15 Wh = 54 kJ → 6e-13 kg = 0.6 ng.
 * Burning methane: 890 kJ per mole, reactants 16 + 64 = 80 g:
 * 8.9e5 / 9e16 / 0.080 = 1.2e-10 of the mass (about 1 part in 10 billion).
 * Helium-4: 2 × 1.007276 + 2 × 1.008665 = 4.031882 u, nucleus 4.001506 u:
 * missing 0.030376 u = 0.75%, × 931.5 MeV/u = 28.3 MeV. 4 hydrogen atoms
 * (4 × 1.007825 = 4.0313 u) → helium-4 atom 4.002603 u: 0.71% lighter.
 * Sun: 3.8e26 W ÷ 9e16 = 4.2e9 kg/s = 4.2 million tonnes a second.
 * Nuclear 0.0075 vs chemical 1.2e-10: about 60 million times bigger.
 */

type Entities = Record<string, Entity>;

// ── Small pieces ────────────────────────────────────────────────────────────
function tag(id: string, x: number, y: number, w: number, words: string): Entities {
	return {
		[id]: rect(x, y, w, 52, { tone: 'error', fill: 0.12, width: 1.5 }),
		[`${id}K`]: text(x + w / 2, y + 15, 'COMMON IDEA', { size: 14, tone: 'error' }),
		[`${id}T`]: text(x + w / 2, y + 36, words, { size: 15, tone: 'error', bold: false })
	};
}

const proton = (x: number, y: number) => counter(x, y, { r: 14, tone: 'error', text: '+' });
const neutron = (x: number, y: number) => counter(x, y, { r: 14, tone: 'muted' });

/** Four nucleons in a row on a pan (unbound) at centre x, sitting on y. */
function apart(cx: number, y: number): Entities {
	return {
		n0: proton(cx - 45, y),
		n1: neutron(cx - 15, y),
		n2: neutron(cx + 15, y),
		n3: proton(cx + 45, y)
	};
}

/** Helium-4: the four nucleons packed together, centred at (cx, cy). */
function helium(cx: number, cy: number): Entities {
	return {
		h0: proton(cx - 13, cy - 13),
		h1: neutron(cx + 13, cy - 13),
		h2: neutron(cx - 13, cy + 13),
		h3: proton(cx + 13, cy + 13)
	};
}

// ── A pair of scales ────────────────────────────────────────────────────────
const PX = 250;
const PY = 150;
const HALF = 150;
const DROP = 80;
const PAN = 55;

/** Scales tilted by deg (positive: left side down); returns pan centres too. */
function scales(deg: number) {
	const a = (deg * Math.PI) / 180;
	const lx = PX - HALF * Math.cos(a);
	const ly = PY + HALF * Math.sin(a);
	const rx = PX + HALF * Math.cos(a);
	const ry = PY - HALF * Math.sin(a);
	const pan = (id: string, x: number, y: number): Entities => ({
		[id]: segment(x - PAN, y + DROP, x + PAN, y + DROP, { width: 4 }),
		[`${id}S1`]: segment(x, y, x - PAN + 6, y + DROP, { width: 1.5, tone: 'muted' }),
		[`${id}S2`]: segment(x, y, x + PAN - 6, y + DROP, { width: 1.5, tone: 'muted' })
	});
	return {
		ents: {
			stand: polygon([PX - 50, PY + 200, PX + 50, PY + 200, PX, PY], {
				tone: 'muted',
				fill: 0.2,
				width: 2
			}),
			beam: segment(lx, ly, rx, ry, { width: 5 }),
			pivot: counter(PX, PY, { r: 6, tone: 'ink' }),
			...pan('panL', lx, ly),
			...pan('panR', rx, ry)
		} as Entities,
		left: { x: lx, y: ly + DROP },
		right: { x: rx, y: ry + DROP }
	};
}

// ── Step 4: heat the water ──────────────────────────────────────────────────
function heat(dT: number) {
	const kJ = 4.18 * dT;
	const ng = ((4180 * dT) / 9e16) * 1e12;
	const s = scales((dT / 80) * 8);
	return {
		scene: {
			entities: {
				...s.ents,
				hot: counter(s.left.x, s.left.y - 26, { r: 24, style: 'cup', tone: 'error' }),
				hotL: text(s.left.x, s.left.y + 26, `heated ${dT} °C`, { size: 15, tone: 'error' }),
				cold: counter(s.right.x, s.right.y - 26, { r: 24, style: 'cup', tone: 'blue' }),
				coldL: text(s.right.x, s.right.y + 26, 'not heated', { size: 15, tone: 'blue' }),
				tiltL: text(PX, 400, 'tilt hugely exaggerated', { size: 15, tone: 'muted' }),
				r1: text(520, 110, '1 kg of water', { size: 17, anchor: 'start' }),
				r2: text(520, 160, `energy added: ${Math.round(kJ)} kJ`, { size: 17, anchor: 'start' }),
				r3: text(520, 215, `mass gained: ${ng.toFixed(1)} ng`, {
					size: 20,
					anchor: 'start',
					tone: 'result',
					bold: true
				}),
				r4: text(520, 260, 'ng: a billionth of a gram', {
					size: 15,
					anchor: 'start',
					tone: 'muted'
				})
			}
		}
	};
}

// ── The Sun ─────────────────────────────────────────────────────────────────
function sun(cx: number, cy: number, r: number): Entities {
	const out: Entities = { sun: circle(cx, cy, r, { tone: 'accent', filled: true }) };
	for (let i = 0; i < 12; i++) {
		const a = (i * Math.PI) / 6;
		out[`ray${i}`] = segment(
			cx + (r + 10) * Math.cos(a),
			cy + (r + 10) * Math.sin(a),
			cx + (r + 32) * Math.cos(a),
			cy + (r + 32) * Math.sin(a),
			{ tone: 'accent', width: 3 }
		);
	}
	return out;
}

/** A wiggly line of light leaving to the right from (x, y). */
function light(x: number, y: number, len: number): Entities {
	const pts: number[] = [];
	for (let i = 0; i <= 16; i++)
		pts.push(x + (len * i) / 16, y + (i % 2 ? -10 : 10) * (i % 4 ? 1 : 0));
	return {
		light: polygon(pts, { open: true, tone: 'accent', width: 3 }),
		lightA: segment(x + len, y, x + len + 18, y, { width: 3, tone: 'accent', arrow: 'end' })
	};
}

const study: CaseStudyInput = {
	category: 'ideas',
	uses: ['relativistic-energy', 'mass-energy', 'fission-and-fusion'],
	lesson: {
		id: 'e-equals-mc2',
		title: 'E = mc²: not just about bombs',
		summary:
			'The world’s most famous equation is usually filed under “atom bombs”. It is really about everything: a cup of tea gets heavier as it heats up.',
		level: 'advanced',
		minutes: 7,
		version: 1,
		requires: [],
		metrics: [],
		goals: [
			{ text: 'Say what E = mc² means, in one sentence', step: 2 },
			{ text: 'Work out the mass of an everyday amount of energy', step: 4 },
			{ text: 'Explain why helium-4 weighs less than its parts', step: 5 },
			{ text: 'Say why “mass turns into energy” is misleading', step: 7 }
		],
		steps: [
			{
				short: 'The bomb equation?',
				chapter: 'problem',
				title: 'What most people think',
				body: [
					'Say “$E = mc^2$” and most people think of <b>atom bombs and nuclear power</b>. The usual story: in a nuclear reaction, a little matter is destroyed and “turns into” a lot of energy.',
					'So a hot cup of tea, or a charged phone, has nothing to do with it. Or does it?'
				],
				changes: ['+ a nuclear burst', '+ a hot cup of tea'],
				scene: {
					entities: {
						...tag('tagL', 30, 40, 360, 'E = mc² is the atom-bomb equation'),
						...tag('tagR', 405, 40, 370, 'only nuclear reactions change mass'),
						...apart(205, 230),
						...Object.fromEntries(
							Array.from({ length: 8 }, (_, i) => {
								const a = (i * Math.PI) / 4 + Math.PI / 8;
								return [
									`burst${i}`,
									segment(
										205 + 70 * Math.cos(a),
										230 + 70 * Math.sin(a),
										205 + 110 * Math.cos(a),
										230 + 110 * Math.sin(a),
										{ width: 3, tone: 'accent' }
									)
								];
							})
						),
						cup: counter(590, 240, { r: 45, style: 'cup', tone: 'error' }),
						cupL: text(590, 320, 'a hot cup of tea', { size: 16 }),
						cupQ: text(590, 360, 'nothing to do with it?', { size: 16, tone: 'unknown' })
					}
				}
			},
			{
				short: 'Mass is energy',
				chapter: 'insight',
				title: 'What it actually says',
				body: [
					'<b>Mass is a form of energy: whenever an object at rest gains or loses energy, its mass goes up or down by that energy divided by $c^2$.</b>',
					'$c$ is the speed of light, so $c^2$ is enormous: $9 \\times 10^{16}$ joules for every kilogram. Here $E$ is the energy an object has at rest; a moving object has more.'
				],
				changes: ['− the nucleus and the cup', '+ the equation, piece by piece'],
				scene: {
					entities: {
						eq: text(400, 130, '$E = mc^2$', { size: 64, bold: true }),
						eE: text(150, 270, '$E$: energy (J)', { size: 18, tone: 'accent' }),
						eM: text(400, 270, '$m$: mass (kg)', { size: 18, tone: 'blue' }),
						eC: text(650, 270, '$c^2 = 9 \\times 10^{16}$ J per kg', { size: 18, tone: 'result' }),
						eNote: text(400, 360, 'energy and mass: one thing, measured in two units', {
							size: 17,
							tone: 'muted'
						})
					}
				}
			},
			{
				short: 'The exchange rate',
				chapter: 'explore',
				title: 'A huge exchange rate',
				body: [
					'One gram of mass is $10^{-3} \\times 9 \\times 10^{16} = 9 \\times 10^{13}$ J: about <b>25 million kWh</b> of energy.',
					'Turn it round: one kWh, a 1 kW heater running for an hour, has a mass of only about <b>40 nanograms</b> (40 billionths of a gram). Everyday energy changes do change mass; the change is just far too small to weigh.'
				],
				changes: ['− the equation', '+ 1 gram as energy', '+ 1 kWh as mass'],
				scene: {
					entities: {
						g1: counter(110, 140, { r: 22, tone: 'blue' }),
						g1L: text(110, 185, '1 gram', { size: 16, tone: 'blue' }),
						a1: segment(160, 140, 380, 140, { width: 3, arrow: 'end', tone: 'muted' }),
						a1L: text(270, 118, '× $c^2$', { size: 16, tone: 'muted' }),
						e1: text(580, 125, '$9 \\times 10^{13}$ J', { size: 24, tone: 'accent', bold: true }),
						e1L: text(580, 160, 'about 25 million kWh', { size: 16, tone: 'accent' }),
						heat: rect(80, 270, 60, 40, { tone: 'error', fill: 0.4, width: 2 }),
						heatL: text(110, 335, '1 kWh', { size: 16, tone: 'error' }),
						a2: segment(160, 290, 380, 290, { width: 3, arrow: 'end', tone: 'muted' }),
						a2L: text(270, 268, '÷ $c^2$', { size: 16, tone: 'muted' }),
						m2: text(580, 275, '$4 \\times 10^{-11}$ kg', { size: 24, tone: 'blue', bold: true }),
						m2L: text(580, 310, 'about 40 nanograms', { size: 16, tone: 'blue' })
					}
				}
			},
			{
				short: 'Heavier when hot',
				chapter: 'explore',
				title: 'Hot tea is heavier',
				body: [
					'Drag the slider to heat 1 kg of water. Every joule you add adds mass: heated by 80 °C, it is about <b>3.7 nanograms</b> heavier.',
					'The same goes for a charged phone battery (about 15 Wh: roughly 0.6 ng heavier) or a stretched spring. No scales on Earth could weigh these, but the rule holds for all of them.'
				],
				changes: ['− the exchange rates', '+ scales with hot and cold water', '+ heating slider'],
				interact: {
					kind: 'slider',
					controls: [{ key: 't', label: 'Heated by (°C)', min: 0, max: 80, step: 10, value: 80 }]
				},
				scene: heat(80).scene,
				live: (vars) => {
					const t = Math.min(80, Math.max(0, Number(vars.t) || 0));
					return heat(t);
				}
			},
			{
				short: 'Lighter than its parts',
				chapter: 'explore',
				title: 'In nuclei, the change is big enough to weigh',
				body: [
					'A helium-4 nucleus is made of 2 protons and 2 neutrons. Yet it is <b>about 0.75% lighter</b> than those four particles apart. When they bind, 28.3 MeV of energy leaves, and the mass goes with it.',
					'Burning fuel changes mass by only about one part in ten billion. Nuclear reactions change it millions of times more, which is why they release so much energy.'
				],
				changes: ['− the cups', '+ 4 separate particles on the left', '+ helium-4 on the right'],
				scene: (() => {
					const s = scales(6);
					return {
						entities: {
							...s.ents,
							...apart(s.left.x, s.left.y - 16),
							...helium(s.right.x, s.right.y - 30),
							leftL: text(s.left.x, s.left.y + 30, '2 p + 2 n apart', { size: 15 }),
							rightL: text(s.right.x, s.right.y + 30, 'helium-4', { size: 15 }),
							tiltL: text(PX, 400, 'tilt exaggerated', { size: 15, tone: 'muted' }),
							work: panel(
								455,
								70,
								320,
								[
									'apart: 4.0319 u',
									'helium-4: 4.0015 u',
									'missing: 0.0304 u (0.75%)',
									'energy out: 28.3 MeV',
									'burning fuel: about $10^{-10}$'
								],
								{ title: 'Weighing a nucleus', size: 16, lineH: 38, highlight: 2 }
							),
							uL: text(615, 330, 'u: atomic mass unit, $1.66 \\times 10^{-27}$ kg', {
								size: 14,
								tone: 'muted'
							})
						}
					};
				})()
			},
			{
				short: 'The Sun',
				chapter: 'explore',
				title: 'Where you meet it: the Sun',
				body: [
					'In the Sun’s core, hydrogen fuses into helium, and the helium is about 0.7% lighter than the hydrogen it came from. The energy leaves, almost all of it as sunlight.',
					'The Sun gives out $3.8 \\times 10^{26}$ W. Divide by $c^2$: it loses about <b>4 million tonnes of mass every second</b>. Even at today’s rate for all 4.6 billion years, that adds up to only about 0.03% of its mass.'
				],
				changes: ['− the scales', '+ the Sun', '+ the working'],
				scene: {
					entities: {
						...sun(190, 225, 100),
						sunL: text(190, 400, 'the Sun', { size: 17 }),
						work: panel(
							400,
							90,
							375,
							[
								'power: $3.8 \\times 10^{26}$ J each second',
								'mass lost $= E \\div c^2$',
								'$= 3.8 \\times 10^{26} \\div (9 \\times 10^{16})$',
								'$= 4.2 \\times 10^{9}$ kg each second',
								'about 4 million tonnes a second'
							],
							{ title: 'The Sun gets lighter', size: 16, lineH: 40, highlight: 4 }
						)
					}
				}
			},
			{
				short: 'What it doesn’t say',
				chapter: 'insight',
				title: 'What it does NOT say',
				body: [
					'Nothing is destroyed in fusion or fission. The same number of nuclear particles (protons and neutrons together) is there before and after. They are now bound more tightly, with less energy, so they have less mass. <b>The missing mass leaves with the energy</b>, as light and fast-moving particles.',
					'And it isn’t only nuclear: any energy change inside an object, chemical or a cup of tea cooling, changes its mass. Nuclear changes are just big enough to notice.'
				],
				callout: {
					kind: 'warn',
					text: '“Mass turns into energy” is misleading: mass is a form of energy all along, and total energy is never lost. Matter itself vanishes only in rare cases like matter meeting antimatter, and even then the energy, and with it the mass, is carried off by the light made.'
				},
				changes: ['− the Sun', '+ before and after: the same 4 particles', '+ energy leaving'],
				scene: {
					entities: {
						...tag('tagL', 40, 40, 400, 'matter is destroyed to make energy'),
						x1: segment(60, 35, 420, 97, { width: 4, tone: 'error' }),
						x2: segment(60, 97, 420, 35, { width: 4, tone: 'error' }),
						...apart(150, 220),
						befL: text(150, 270, 'before: 4 particles', { size: 16 }),
						arr: segment(230, 220, 320, 220, { width: 3, arrow: 'end', tone: 'muted' }),
						...helium(390, 220),
						aftL: text(390, 270, 'after: 4 particles', { size: 16 }),
						...light(440, 220, 200),
						lightL: text(560, 180, 'energy out: 28.3 MeV', { size: 16, tone: 'accent' }),
						massL: text(400, 350, 'the mass that goes missing leaves with the energy', {
							size: 17,
							tone: 'result',
							bold: true
						})
					}
				}
			},
			{
				short: 'Recap',
				chapter: 'recap',
				title: 'Recap',
				body: [
					'<ul class="takeaways"><li>Mass is a form of energy: $E = mc^2$, with $c^2 = 9 \\times 10^{16}$ J per kg.</li><li>Any energy change inside an object changes its mass: tiny for heat and chemistry, about 0.75% when helium-4 forms.</li><li>The Sun loses about 4 million tonnes a second as sunlight.</li><li>Nothing is destroyed: the mass leaves with the energy.</li></ul>'
				],
				changes: ['− before and after', '+ the equation', '+ the rules'],
				scene: {
					entities: {
						eq: text(190, 225, '$E = mc^2$', { size: 52, bold: true }),
						rules: panel(
							390,
							90,
							385,
							[
								'mass is a form of energy',
								'add energy: mass goes up',
								'chemistry: about $10^{-10}$ of the mass',
								'helium-4: about 0.75%',
								'nothing destroyed: mass leaves'
							],
							{ title: 'E = mc²', size: 16, lineH: 40, highlight: 0 }
						)
					}
				}
			}
		],
		quiz: [
			{
				kind: 'choice',
				question: 'You fully charge a phone battery. What happens to its mass?',
				choices: [
					{ text: 'Nothing: only nuclear reactions change mass' },
					{ text: 'It goes down, because energy is used up' },
					{ text: 'It goes up by a tiny amount, far too small to weigh', correct: true }
				],
				explain:
					'The stored energy has mass $E/c^2$: about 15 Wh gives roughly 0.6 nanograms, real but unweighable.'
			},
			{
				kind: 'choice',
				question: 'Why is a helium-4 nucleus lighter than 2 free protons plus 2 free neutrons?',
				choices: [
					{ text: 'Energy left when they bound together, and took mass with it', correct: true },
					{ text: 'Some of the protons are destroyed when they bind' },
					{ text: 'Neutrons lose their mass inside a nucleus' },
					{ text: 'It isn’t: mass can never change' }
				],
				explain:
					'The same four particles are there; bound, they have 28.3 MeV less energy, which is about 0.75% less mass.'
			},
			{
				kind: 'choice',
				question: 'Why do we never notice mass changing when we burn fuel?',
				choices: [
					{ text: 'Chemical reactions don’t follow $E = mc^2$' },
					{ text: 'The change is only about one part in ten billion', correct: true },
					{ text: 'The smoke carries all the mass away' }
				],
				explain:
					'Chemical energies are small compared with $mc^2$, so the products are lighter by only about $10^{-10}$ of the mass, far below what scales can detect.'
			}
		]
	}
};

export default study;
