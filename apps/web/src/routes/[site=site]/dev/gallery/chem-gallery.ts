import type { Entity } from '@dfs/engine';
import { text } from '@dfs/kit-math-2d';
import {
	atom,
	burner,
	energyProfile,
	glass,
	molecule,
	orbital,
	orbitalBoxes,
	particleBox,
	periodicTable,
	phScale,
	shellsOf,
	spectrum
} from '@dfs/kit-chem-2d';

interface Item {
	name: string;
	note: string;
	scene: { entities: Record<string, Entity> };
}

/** Every chem-2d entity in use. */
export const chemGallery: Item[] = [
	{
		name: 'atom',
		note: 'Bohr atoms: shells [2, 8, 1]; ion with brackets and charge; outer shell only with a cross (dot-and-cross).',
		scene: {
			entities: {
				na: atom(150, 210, shellsOf(11), { nucleus: 'Na', label: 'sodium 2, 8, 1' }),
				cl: atom(420, 210, [2, 8, 8], {
					nucleus: 'Cl',
					crosses: 1,
					charge: '−',
					outerTone: 'blue',
					label: 'chloride ion',
					r0: 34,
					gap: 22
				}),
				h: atom(670, 210, [1], {
					nucleus: '1p',
					outerOnly: true,
					electron: 'cross',
					label: 'hydrogen'
				})
			}
		}
	},
	{
		name: 'molecule',
		note: 'Presets in ball, letters (with lone pairs and δ charges), skeletal and space-filling modes. Bonds and positions tween.',
		scene: {
			entities: {
				w: molecule(120, 150, 'water', { label: 'water (ball)' }),
				w2: molecule(330, 150, 'water', {
					mode: 'letters',
					charges: ['δ−', 'δ+', 'δ+'],
					chargeAngles: [0, 200, 340],
					label: 'water (letters)'
				}),
				co2: molecule(590, 140, 'carbon-dioxide', { label: 'carbon dioxide' }),
				eth: molecule(150, 340, 'ethanol', {
					mode: 'letters',
					r: 18,
					spread: 0.85,
					label: 'ethanol'
				}),
				ene: molecule(420, 340, 'ethene', { mode: 'skeletal', label: 'ethene (skeletal)' }),
				ch4: molecule(650, 340, 'methane', {
					mode: 'space',
					r: 16,
					label: 'methane (space-filling)'
				})
			}
		}
	},
	{
		name: 'periodicTable',
		note: 'Full table coloured by block with group and period numbers; f-block underneath.',
		scene: {
			entities: {
				t: periodicTable(58, 40, {
					cell: 38,
					cellH: 36,
					fBlock: true,
					colorBy: 'block',
					groupLabels: true,
					periodLabels: true,
					highlight: ['Na', 'Cl', 'Fe']
				})
			}
		}
	},
	{
		name: 'periodicTable (main groups)',
		note: 'The 8-column table up to calcium with numbers; metals vs non-metals; Mendeleev-style unknown cells.',
		scene: {
			entities: {
				t: periodicTable(70, 50, {
					layout: 'main',
					periods: 4,
					cell: 56,
					show: 'number',
					colorBy: 'kind',
					groupLabels: true,
					periodLabels: true,
					unknown: ['Ge']
				}),
				t2: periodicTable(560, 80, {
					layout: 'main',
					periods: 3,
					cell: 26,
					show: 'blank',
					heat: { Li: 0.2, Na: 0.5, K: 0.9 }
				})
			}
		}
	},
	{
		name: 'glass + burner',
		note: 'Beaker, conical flask, round flask, test tube, cylinder and burette with fill, bubbles, precipitate and ticks; burners.',
		scene: {
			entities: {
				b: glass('beaker', 90, 380, { fill: 0.6, bubbles: 5, phase: 0.3, label: 'beaker' }),
				c: glass('conical', 230, 380, {
					fill: 0.35,
					liquid: '#e84a5f',
					liquidAlpha: 0.5,
					label: 'conical'
				}),
				r: glass('round', 370, 380, { fill: 0.4, liquid: 'teal', stopper: true, label: 'round' }),
				t: glass('tube', 470, 380, {
					fill: 0.5,
					solid: 0.12,
					solidColor: '#f2f2f2',
					label: 'tube'
				}),
				m: glass('cylinder', 550, 380, { fill: 0.7, label: 'cylinder' }),
				u: glass('burette', 640, 380, { fill: 0.8, h: 330 }),
				bn: burner('bunsen', 740, 380, { flame: 0.8, air: true }),
				cd: burner('candle', 740, 180, { flame: 1 })
			}
		}
	},
	{
		name: 'particleBox',
		note: 'heat 0 solid, 1 liquid, 2 gas (tweens between); diffusion of a second kind.',
		scene: {
			entities: {
				s: particleBox(30, 120, 170, 170, { n: 20, heat: 0, label: 'solid' }),
				l: particleBox(220, 120, 170, 170, { n: 20, heat: 1, label: 'liquid' }),
				g: particleBox(410, 120, 170, 170, { n: 20, heat: 2, arrows: true, label: 'gas' }),
				d: particleBox(600, 120, 170, 170, {
					n: 12,
					heat: 2,
					n2: 8,
					diffuse: 0.3,
					r: 8,
					label: 'diffusing'
				})
			}
		}
	},
	{
		name: 'energyProfile',
		note: 'Exothermic profile with Ea and ΔH arrows, a catalysed route and a dot riding the curve.',
		scene: {
			entities: {
				p: energyProfile(120, 50, 560, 320, {
					reactants: 45,
					products: 15,
					peak: 85,
					catalysed: 62,
					reactantsLabel: '$\\ce{H2 + I2}$',
					productsLabel: '$\\ce{2HI}$',
					showEa: true,
					showDH: true,
					progress: 0.35
				})
			}
		}
	},
	{
		name: 'orbital + orbitalBoxes',
		note: 's, p and d shapes; arrows-in-boxes for nitrogen (Hund) and oxygen.',
		scene: {
			entities: {
				s: orbital(90, 130, 's', { r: 50, label: 's' }),
				px: orbital(250, 130, 'px', { r: 60, axes: true, label: 'p (x)' }),
				pz: orbital(430, 130, 'pz', { r: 55, label: 'p (z)' }),
				d: orbital(600, 130, 'dxy', { r: 55, label: 'd' }),
				n: orbitalBoxes(80, 340, ['1s', '2s', '2p'], [1, 1, 3], [2, 2, 3]),
				o: orbitalBoxes(450, 340, ['1s', '2s', '2p'], [1, 1, 3], [2, 2, 4], { highlight: [2] }),
				tn: text(190, 400, 'nitrogen', { size: 16 }),
				to: text(560, 400, 'oxygen', { size: 16 })
			}
		}
	},
	{
		name: 'spectrum + phScale',
		note: 'Hydrogen emission lines (656, 486, 434, 410 nm); universal indicator scale with a pointer and markers.',
		scene: {
			entities: {
				h: spectrum(100, 60, 600, 60, {
					min: 380,
					max: 700,
					mode: 'emission',
					lines: [410, 434, 486, 656],
					lineLabels: ['410', '434', '486', '656'],
					tick: 50,
					label: 'hydrogen'
				}),
				ph: phScale(100, 280, 600, {
					value: 3,
					valueLabel: 'lemon juice',
					items: [7, 12],
					itemLabels: ['pure water', 'soap'],
					captions: ['acid', 'neutral', 'alkali']
				})
			}
		}
	}
];
