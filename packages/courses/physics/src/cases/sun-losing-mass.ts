import type { Entity } from '@dfs/engine';
import { circle, counter, grid, panel, segment, text } from '@dfs/kit-math-2d';
import type { CaseStudyInput } from '../schema';

/*
 * Storyboard: curriculum/cases/sun-losing-mass.md
 * No physics kit yet: the Sun is a filled circle with ray segments around it;
 * nuclei are counters (protons red with "+", neutrons muted) as in the
 * mass-energy and fission-and-fusion lessons. The explore step shows the
 * mass lost as a dot grid, one dot per Earth mass.
 *
 * Numbers (checked with python3), as in mass-energy: c = 3.00e8 m/s, Sun's
 * power 3.8e26 W → m = 3.8e26 ÷ 9.0e16 = 4.22e9 kg every second (4.2 million
 * tonnes); E ÷ c = 1.27e18 (the wrong choice). 4 H-1 atoms 4 × 1.007825 =
 * 4.0313 u, helium-4 4.002603 u: missing 0.028697 u = 0.712%, × 931.5 =
 * 26.7 MeV. Hydrogen fused: 4.2e9 ÷ 0.0071 = 5.9e11 kg/s (600 million t);
 * 99.29% stays as helium. One year 3.156e7 s: 1.33e17 kg. Earth 5.97e24 kg,
 * Sun 1.99e30 kg. Lost in g billion years: 1.33e26 × g kg = 22.32 g Earths,
 * 0.00670 g % of the Sun: 1 → 22, 0.0067%; 4.6 → 103, 0.031%; 10 → 223,
 * 0.067%.
 */

type Entities = Record<string, Entity>;

const PER_GYR = 4.2222e9 * 3.156e16; // kg lost per billion years
const EARTH = 5.97e24;
const SUN = 1.99e30;
const SNAPS = [1, 2, 3, 4.6, 6, 8, 10];

/** 6.13e26 → "$6.1 \\times 10^{26}$" */
function sci(v: number): string {
	const n = Math.floor(Math.log10(v));
	const a = (v / 10 ** n).toFixed(1);
	return `$${a} \\times 10^{${n}}$`;
}

// ── The Sun ─────────────────────────────────────────────────────────────────
function sun(cx: number, cy: number, r: number, gap: number, len: number): Entities {
	const out: Entities = {
		sun: circle(cx, cy, r, { tone: 'accent', filled: true })
	};
	for (let i = 0; i < 12; i++) {
		const a = (i * Math.PI) / 6;
		const c = Math.cos(a);
		const s = Math.sin(a);
		out[`ray${i}`] = segment(
			cx + (r + gap) * c,
			cy + (r + gap) * s,
			cx + (r + gap + len) * c,
			cy + (r + gap + len) * s,
			{ tone: 'accent', width: 3 }
		);
	}
	return out;
}

const bigSun = (): Entities => ({
	...sun(170, 200, 95, 12, 26),
	sunL: text(170, 368, 'the Sun', { size: 17 }),
	powL: text(170, 396, 'power: $3.8 \\times 10^{26}$ W', { size: 16, tone: 'muted' })
});

const RX = 350;
const RW = 420;

const known = (last: string): Entities => ({
	known: panel(
		RX,
		80,
		RW,
		["Sun's power: $3.8 \\times 10^{26}$ W", '$c = 3.00 \\times 10^8$ m/s', '$E = mc^2$', last],
		{ title: 'What we know', size: 17, highlight: 3 }
	)
});

// ── Step 4: fusion in the core ──────────────────────────────────────────────
const proton = (x: number, y: number) => counter(x, y, { r: 14, tone: 'error', text: '+' });
const neutron = (x: number, y: number) => counter(x, y, { r: 14, tone: 'muted' });

function fusion(): Entities {
	return {
		core: text(170, 70, 'in the Sun’s core', { size: 17, tone: 'muted' }),
		h0: proton(70, 170),
		h1: proton(110, 170),
		h2: proton(70, 210),
		h3: proton(110, 210),
		hL: text(90, 255, '4 hydrogen nuclei', { size: 15 }),
		arr: segment(140, 190, 200, 190, { width: 2.5, arrow: 'end' }),
		he0: proton(230, 175),
		he1: neutron(260, 175),
		he2: neutron(230, 205),
		he3: proton(260, 205),
		heL: text(245, 255, 'helium-4', { size: 15 }),
		mev: text(170, 315, '+ 26.7 MeV of energy', { size: 19, tone: 'result', bold: true })
	};
}

// ── Step 5: billions of years ───────────────────────────────────────────────
function years(g: number) {
	const kg = PER_GYR * g;
	const earths = Math.round(kg / EARTH);
	const pct = ((kg / SUN) * 100).toPrecision(2);
	return {
		scene: {
			entities: {
				...sun(140, 210, 70, 10, 20),
				sunL: text(140, 345, 'the Sun', { size: 17 }),
				sunM: text(140, 372, '$2.0 \\times 10^{30}$ kg', { size: 16, tone: 'muted' }),
				lostL: text(300, 60, `lost in ${g} billion years:`, { size: 18, anchor: 'start' }),
				lostM: text(300, 94, `${sci(kg)} kg`, { size: 18, anchor: 'start', tone: 'accent' }),
				earths: grid(300, 125, 9, 25, { cell: 16, dots: true, shaded: earths, tone: 'blue' }),
				earthL: text(300, 300, `each dot: the mass of the Earth (${earths} dots)`, {
					size: 15,
					anchor: 'start',
					tone: 'muted'
				}),
				share: text(300, 342, `share of the Sun’s mass: ${pct}%`, {
					size: 20,
					anchor: 'start',
					tone: 'result',
					bold: true
				})
			}
		},
		metrics: { P: '3.8 × 10²⁶ W', dm: '4.2 × 10⁹ kg/s', H: '5.9 × 10¹¹ kg/s', lost: `${pct}%` }
	};
}

const DONE = { P: '3.8 × 10²⁶ W', dm: '4.2 × 10⁹ kg/s', H: '5.9 × 10¹¹ kg/s', lost: '0.031%' };

const study: CaseStudyInput = {
	category: 'space',
	uses: ['mass-energy', 'fission-and-fusion'],
	lesson: {
		id: 'sun-losing-mass',
		title: 'The Sun gets lighter every second',
		summary:
			'The Sun pours out light, and energy has mass. Work out how many tonnes it loses every second, and why it will never notice.',
		level: 'advanced',
		minutes: 6,
		version: 1,
		requires: [],
		metrics: [
			{ key: 'P', label: 'Sun’s power' },
			{ key: 'dm', label: 'Mass lost' },
			{ key: 'H', label: 'Hydrogen fused' },
			{ key: 'lost', label: 'Lost so far' }
		],
		steps: [
			{
				short: 'A lighter Sun',
				chapter: 'problem',
				title: 'Does the Sun get lighter as it shines?',
				body: [
					'Every second, the Sun sends out $3.8 \\times 10^{26}$ J of light and heat in all directions. Its <b>power</b>, the energy it gives out each second, is $3.8 \\times 10^{26}$ W.',
					'In the mass-energy lesson you saw that energy has mass. So does the shining Sun get lighter? <b>How much mass does it lose every second?</b>'
				],
				callout: {
					kind: 'concept',
					text: '$3.8 \\times 10^{26}$ is 38 followed by 25 zeros. Numbers this big are written in standard form (scientific notation).'
				},
				changes: ['+ the Sun and its light', '+ what we know'],
				metrics: { P: '3.8 × 10²⁶ W', dm: '?', H: '?', lost: '?' },
				scene: { entities: { ...bigSun(), ...known('mass lost each second: ?') } }
			},
			{
				short: 'Your guess',
				chapter: 'predict',
				title: 'How much lighter each second?',
				body: [
					'Each second the Sun gives out $3.8 \\times 10^{26}$ J. Energy has mass, by $E = mc^2$.'
				],
				revealBody: [
					'<b>About $4.2 \\times 10^9$ kg, over 4 million tonnes, every second.</b> The next step works it out.'
				],
				changes: ['~ (after you answer) the mass lost each second'],
				metrics: { P: '3.8 × 10²⁶ W', dm: '?', H: '?', lost: '?' },
				predict: {
					question: 'How much mass does the Sun lose every second?',
					choices: [
						{
							text: 'None: light has no mass, so nothing is lost',
							hint: 'The energy that leaves carries mass with it: $m = E \\div c^2$. Lose energy, lose mass, as with the helium nucleus.'
						},
						{
							text: 'About $1.3 \\times 10^{18}$ kg',
							hint: 'That is $E \\div c$. $E = mc^2$ has $c$ squared, so divide by $c^2 = 9.0 \\times 10^{16}$.'
						},
						{
							text: 'About 600 million tonnes: all the hydrogen it fuses',
							hint: 'The hydrogen it fuses isn’t lost: it becomes helium, which stays in the Sun. Only the mass that leaves as energy is lost.'
						},
						{ text: 'About 4 million tonnes', correct: true }
					]
				},
				scene: { entities: { ...bigSun(), ...known('mass lost each second: ?') } },
				live: ({ revealed }) =>
					revealed
						? {
								scene: {
									entities: {
										...bigSun(),
										...known('mass lost each second: $4.2 \\times 10^9$ kg')
									}
								},
								metrics: { P: '3.8 × 10²⁶ W', dm: '4.2 × 10⁹ kg/s', H: '?', lost: '?' }
							}
						: {}
			},
			{
				short: 'm = E ÷ c²',
				chapter: 'derive',
				title: 'Turning energy back into mass',
				body: [
					'Turn $E = mc^2$ around to find the mass: $m = E \\div c^2$. Here $c^2 = (3.00 \\times 10^8)^2 = 9.0 \\times 10^{16}\\ \\text{m}^2/\\text{s}^2$.',
					'$m = 3.8 \\times 10^{26} \\div 9.0 \\times 10^{16} =$ <b>$4.2 \\times 10^9$ kg every second</b>. That is 4.2 million tonnes of the Sun leaving as light and heat, every second.'
				],
				callout: {
					kind: 'concept',
					text: 'Units check: $\\text{J} \\div (\\text{m/s})^2 = \\text{kg m}^2/\\text{s}^2 \\div \\text{m}^2/\\text{s}^2 = \\text{kg}$.'
				},
				changes: ['− what we know', '+ the mass worked out'],
				metrics: { P: '3.8 × 10²⁶ W', dm: '4.2 × 10⁹ kg/s', H: '?', lost: '?' },
				scene: {
					entities: {
						...bigSun(),
						calc: panel(
							RX,
							80,
							RW,
							[
								'$m = E \\div c^2$',
								'$c^2 = (3.00 \\times 10^8)^2 = 9.0 \\times 10^{16}$',
								'$m = 3.8 \\times 10^{26} \\div 9.0 \\times 10^{16}$',
								'$m = 4.2 \\times 10^9$ kg',
								'= 4.2 million tonnes'
							],
							{ title: 'Each second', size: 17, highlight: 3 }
						)
					}
				}
			},
			{
				short: 'Fusion',
				chapter: 'derive',
				title: 'Where does the mass come from?',
				body: [
					'Deep in its core the Sun fuses hydrogen into helium, in several steps. Overall, <b>4 hydrogen nuclei become 1 helium-4 nucleus</b>. Weigh before and after: 0.0287 u of every 4.0313 u is missing, 0.71%. That gives 26.7 MeV.',
					'So to lose $4.2 \\times 10^9$ kg, the Sun must fuse $4.2 \\times 10^9 \\div 0.0071 = 5.9 \\times 10^{11}$ kg of hydrogen every second: <b>about 600 million tonnes</b>.'
				],
				callout: {
					kind: 'warn',
					text: 'The Sun does not lose the 600 million tonnes of hydrogen it fuses. Over 99% of it stays, as helium. Only the 0.71% that leaves as energy, 4.2 million tonnes, is lost.'
				},
				changes: ['− the Sun', '+ fusion in the core', '+ mass before and after'],
				metrics: { P: '3.8 × 10²⁶ W', dm: '4.2 × 10⁹ kg/s', H: '5.9 × 10¹¹ kg/s', lost: '?' },
				scene: {
					entities: {
						...fusion(),
						mass: panel(
							RX,
							60,
							RW,
							[
								'4 hydrogen: $4 \\times 1.0078 = 4.0313$ u',
								'helium-4: 4.0026 u',
								'missing: 0.0287 u = 0.71%',
								'$0.0287 \\times 931.5 = 26.7$ MeV',
								'hydrogen: $5.9 \\times 10^{11}$ kg each second'
							],
							{ title: 'Mass before and after', size: 17, highlight: 4 }
						)
					}
				}
			},
			{
				short: 'Billions of years',
				chapter: 'explore',
				title: 'Will the Sun run out of mass?',
				body: [
					'The Sun is 4.6 billion years old. Drag the slider to see how much mass it loses at today’s rate, compared with the Earth (each dot) and with the Sun itself, $2.0 \\times 10^{30}$ kg.',
					'In 4.6 billion years that is about 100 Earths of mass, yet only <b>0.03% of the Sun</b>. Even after 10 billion years it is under 0.07%.'
				],
				callout: {
					kind: 'insight',
					text: 'The Sun won’t fade by losing mass. In about 5 billion years its core runs short of hydrogen to fuse, and it swells into a red giant.'
				},
				changes: ['− fusion in the core', '+ the Sun, small', '+ time you choose', '+ Earths lost'],
				metrics: years(4.6).metrics,
				interact: {
					kind: 'slider',
					controls: [
						{
							key: 'g',
							label: 'Time (billion years)',
							min: 1,
							max: 10,
							value: 4.6,
							snaps: SNAPS
						}
					]
				},
				scene: years(4.6).scene,
				live: (vars) => {
					const v = Number(vars.g) || 4.6;
					const g = SNAPS.reduce((b, s) => (Math.abs(s - v) < Math.abs(b - v) ? s : b));
					return years(g);
				}
			},
			{
				short: 'Recap',
				chapter: 'recap',
				title: 'Recap',
				body: [
					'<ul class="takeaways"><li>Energy has mass: the Sun’s $3.8 \\times 10^{26}$ W of light carries away $m = E \\div c^2 = 4.2 \\times 10^9$ kg every second.</li><li>Divide by $c^2$, not $c$: $c^2 = 9.0 \\times 10^{16}\\ \\text{m}^2/\\text{s}^2$.</li><li>The mass comes from fusion: 4 hydrogen nuclei make 1 helium-4, and 0.71% of the mass leaves as energy.</li><li>So the Sun fuses about 600 million tonnes of hydrogen a second, but loses only 4.2 million tonnes.</li><li>In 4.6 billion years it has lost about 100 Earths of mass: only 0.03% of the Sun.</li><li>Physics used: $E = mc^2$ and binding energy; fission and fusion.</li></ul>'
				],
				callout: {
					kind: 'insight',
					text: 'Every star shines this way. The brighter a star, the faster it turns its mass into light.'
				},
				changes: ['− the Earths', '+ the rules'],
				metrics: DONE,
				scene: {
					entities: {
						...bigSun(),
						rules: panel(
							RX,
							80,
							RW,
							[
								'mass lost $= E \\div c^2$ each second',
								'Sun: $4.2 \\times 10^9$ kg every second',
								'it comes from fusing hydrogen',
								'0.71% of the hydrogen’s mass leaves',
								'in 4.6 billion years: 0.03% of the Sun'
							],
							{ title: 'The shrinking Sun', size: 17 }
						)
					}
				}
			}
		]
	}
};

export default study;
