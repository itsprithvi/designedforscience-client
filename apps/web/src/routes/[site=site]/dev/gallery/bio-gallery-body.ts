import {
	alveolus,
	bodyOutline,
	digestiveSystem,
	heart,
	lungs,
	nephron,
	villus
} from '@dfs/kit-bio-2d';
import type { BioItem } from './bio-gallery';

/** bio-2d gallery entries for this group: human body systems. */
export const bioBodyGallery: BioItem[] = [
	{
		name: 'heart',
		note: "Front-view section: the body's right side (blue, deoxygenated) is on the viewer's left. Labels, blood-flow arrows and the body's sides. Tween `beat` 0 → 1 for systole.",
		scene: {
			entities: { h: heart(400, 225, { labels: true, arrows: true, sides: true, s: 0.98 }) }
		}
	},
	{
		name: 'heart (beat, cells)',
		note: 'Systole (`beat: 1`: AV valves shut, semilunar valves open) with blood cells moving along the flow (`cells`, tween `flow`), and the left ventricle highlighted.',
		scene: {
			entities: {
				a: heart(210, 225, { s: 0.85, label: 'diastole' }),
				b: heart(590, 225, {
					s: 0.85,
					beat: 1,
					cells: true,
					flow: 0.3,
					highlight: ['leftVentricle', 'aorta'],
					label: 'systole'
				})
			}
		}
	},
	{
		name: 'lungs',
		note: 'Trachea with cartilage rings, bronchi, bronchioles, alveoli, ribs, intercostal muscles and the diaphragm. `breath` 0 → 1 tweens breathing in; `air` adds arrows.',
		scene: {
			entities: {
				out: lungs(205, 230, { s: 0.55, air: 'out', label: 'breathing out' }),
				in: lungs(595, 230, { s: 0.55, breath: 1, air: 'in', label: 'breathing in' })
			}
		}
	},
	{
		name: 'lungs (labelled)',
		note: 'Every part labelled.',
		scene: { entities: { l: lungs(400, 225, { labels: true }) } }
	},
	{
		name: 'alveolus',
		note: 'Alveolus and capillary: O₂ diffuses into the blood, CO₂ out; blood turns from blue to red. Tween `phase` to move cells and gas.',
		scene: { entities: { a: alveolus(400, 225, { labels: true, phase: 0.2 }) } }
	},
	{
		name: 'digestiveSystem',
		note: "Mouth to anus with liver (body's right), gall bladder, pancreas and appendix. `food` (0 → 1) moves a ball of food through the gut.",
		scene: { entities: { d: digestiveSystem(400, 225, { labels: true, food: 0.35 }) } }
	},
	{
		name: 'villus',
		note: 'A villus: one-cell epithelium with microvilli, capillary network and lacteal; digested food absorbed (tween `phase`).',
		scene: { entities: { v: villus(400, 222, { labels: true, phase: 0.3 }) } }
	},
	{
		name: 'nephron',
		note: "Glomerulus in Bowman's capsule, proximal tubule, loop of Henle, distal tubule, collecting duct; `vessels`, `zones` and moving filtrate (`flow`).",
		scene: {
			entities: {
				n: nephron(400, 225, { labels: true, vessels: true, zones: true, flow: true, phase: 0.1 })
			}
		}
	},
	{
		name: 'bodyOutline',
		note: 'Body outline with organs in place (heart highlighted; some organs labelled). `bodyOrganAt(e, organ)` gives an organ’s scene position for arrows or a zoomed view.',
		scene: {
			entities: {
				b: bodyOutline(180, 225, { s: 0.95, highlight: 'heart' }),
				l: bodyOutline(560, 225, { s: 0.95, labels: ['heart', 'liver', 'kidneys', 'lungs'] })
			}
		}
	}
];
