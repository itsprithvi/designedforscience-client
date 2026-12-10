import {
	flower,
	leaf,
	leafSection,
	plant,
	rootSection,
	seed,
	stemSection,
	stoma
} from '@dfs/kit-bio-2d';
import type { BioItem } from './bio-gallery';

/** bio-2d gallery entries for this group. */
export const bioPlantsGallery: BioItem[] = [
	{
		name: 'leaf',
		note: 'Simple leaf with net veins; compound (pinnate) leaf; a monocot strap leaf with parallel veins and a sheath.',
		scene: {
			entities: {
				a: leaf(150, 205, 'simple', { s: 0.95, label: 'simple, net veins' }),
				b: leaf(400, 215, 'compound', { s: 0.9, label: 'compound' }),
				c: leaf(650, 205, 'simple', { venation: 'parallel', s: 0.9, label: 'parallel veins' })
			}
		}
	},
	{
		name: 'leafSection',
		note: 'Dicot leaf cross-section, labelled, with sunlight and gas exchange at the stoma (`light`, `gases`, `stomaOpen` tweens).',
		scene: {
			entities: {
				ls: leafSection(400, 215, { labels: true, light: true, gases: true, s: 0.92 })
			}
		}
	},
	{
		name: 'stoma',
		note: 'Surface view: guard cells turgid (open) and flaccid (closed). `open` tweens; `water` shows water moving in or out.',
		scene: {
			entities: {
				o: stoma(200, 215, { open: 1, water: true, s: 0.85, label: 'open' }),
				c: stoma(600, 215, { open: 0, water: true, s: 0.85, label: 'closed' })
			}
		}
	},
	{
		name: 'flower',
		note: 'Half-flower, insect-pollinated, labelled, with pollen and a pollen tube growing to an ovule (`pollenTube` tweens).',
		scene: {
			entities: {
				f: flower(400, 215, 'insect', { labels: true, pollen: true, pollenTube: 1 })
			}
		}
	},
	{
		name: 'flower (wind)',
		note: 'Wind-pollinated: tiny dull petals, no nectary, feathery stigma, anthers hanging outside. Stamen group highlighted.',
		scene: {
			entities: {
				f: flower(400, 215, 'wind', { labels: true, highlight: 'stamen' })
			}
		}
	},
	{
		name: 'plant',
		note: 'Whole dicot plant with water (xylem) up, sugar (phloem) down, light, CO₂ in and O₂ out. Tween `phase` to make the flows move.',
		scene: {
			entities: {
				p: plant(400, 228, 'dicot', {
					labels: true,
					arrows: ['water', 'sugar', 'light', 'co2', 'o2'],
					s: 0.95
				})
			}
		}
	},
	{
		name: 'plant (monocot)',
		note: 'Grass-like monocot: strap leaves, fibrous roots, flower spike.',
		scene: { entities: { p: plant(400, 225, 'monocot', { labels: true }) } }
	},
	{
		name: 'stemSection',
		note: 'Dicot stem (bundles in a ring: phloem outside, cambium, xylem inside) and monocot stem (scattered bundles).',
		scene: {
			entities: {
				d: stemSection(200, 215, 'dicot', { s: 0.85, label: 'dicot stem' }),
				m: stemSection(600, 215, 'monocot', { s: 0.85, label: 'monocot stem' })
			}
		}
	},
	{
		name: 'rootSection',
		note: 'Dicot root, labelled: central xylem star with phloem between the arms; water path from a root hair to the xylem.',
		scene: {
			entities: { r: rootSection(400, 225, 'dicot', { labels: true, water: true }) }
		}
	},
	{
		name: 'seed',
		note: 'A bean seed in section, labelled (s 1.2). Monocot (maize grain): endosperm, cotyledon, plumule, radicle.',
		scene: {
			entities: {
				a: seed(400, 170, 'dicot', { labels: true, s: 1.2 })
			}
		}
	},
	{
		name: 'seed (germination)',
		note: 'One seed, `stage` 0.8 → 3: radicle, root hairs, hooked shoot, first leaves (a lesson tweens `stage` on one id).',
		scene: {
			entities: {
				a: seed(110, 225, 'dicot', { stage: 0.8, s: 0.6, soil: false, label: 'radicle out' }),
				b: seed(300, 225, 'dicot', { stage: 1.7, s: 0.6, soil: false, label: 'shoot hooked' }),
				c: seed(490, 225, 'dicot', { stage: 3, s: 0.6, soil: false, label: 'seedling' }),
				d: seed(680, 225, 'monocot', { stage: 3, s: 0.6, soil: false, label: 'maize seedling' })
			}
		}
	}
];
