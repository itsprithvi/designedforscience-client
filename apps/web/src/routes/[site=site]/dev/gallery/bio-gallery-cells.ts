import { cell, organelle } from '@dfs/kit-bio-2d';
import type { BioItem } from './bio-gallery';

/** bio-2d gallery entries for this group. */
export const bioCellsGallery: BioItem[] = [
	{
		name: 'cell (animal)',
		note: 'Animal cell, labelled: nucleus, nucleolus, mitochondria, rough ER, Golgi, ribosomes. No wall, no chloroplasts.',
		scene: { entities: { c: cell(400, 215, 'animal', { labels: true }) } }
	},
	{
		name: 'cell (plant)',
		note: 'Plant cell: cell wall, chloroplasts, large vacuole, nucleus pushed to the side. `detail: "simple"` leaves out ER and Golgi.',
		scene: { entities: { c: cell(400, 215, 'plant', { labels: true }) } }
	},
	{
		name: 'cell (bacterium, highlight)',
		note: 'Bacterium: no nucleus (DNA loop, plasmids), flagellum. Below, an animal cell with `highlight: "mitochondria"` and `show` limited to a few parts.',
		scene: {
			entities: {
				b: cell(370, 110, 'bacterium', { labels: true, s: 0.8 }),
				a: cell(400, 330, 'animal', {
					s: 0.6,
					show: ['membrane', 'cytoplasm', 'nucleus', 'mitochondria'],
					highlight: 'mitochondria'
				})
			}
		}
	},
	{
		name: 'organelle',
		note: 'Single organelles drawn large: mitochondrion (cristae), chloroplast (grana, stroma), nucleus (pores, nucleolus).',
		scene: {
			entities: {
				m: organelle(220, 120, 'mitochondrion', { s: 0.75, label: 'mitochondrion' }),
				c: organelle(580, 120, 'chloroplast', { s: 0.75, label: 'chloroplast' }),
				n: organelle(400, 330, 'nucleus', { s: 0.5, labels: true })
			}
		}
	}
];
