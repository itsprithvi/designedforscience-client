import { cellDivision, chromosome, dna, membrane, mrna, punnett } from '@dfs/kit-bio-2d';
import type { BioItem } from './bio-gallery';

/** bio-2d gallery entries for this group. */
export const bioGeneticsGallery: BioItem[] = [
	{
		name: 'membrane',
		note: 'Phospholipid bilayer with a channel protein; diffusion half way (`phase` 0 → 1 moves particles across).',
		scene: {
			entities: {
				m: membrane(380, 225, 'diffusion', { proteins: ['channel'], phase: 0.5, labels: true })
			}
		}
	},
	{
		name: 'membrane (osmosis, active)',
		note: 'Osmosis: water crosses, sugar cannot. Active transport: a pump uses ATP to move particles against the gradient.',
		scene: {
			entities: {
				o: membrane(200, 225, 'osmosis', { w: 300, s: 0.8, phase: 0.6, label: 'osmosis' }),
				a: membrane(600, 225, 'active', {
					w: 300,
					s: 0.8,
					proteins: ['pump'],
					phase: 0.6,
					label: 'active transport'
				})
			}
		}
	},
	{
		name: 'chromosome',
		note: 'Single chromosome, duplicated (X) with gene loci, and a homologous pair (mother red, father blue) carrying alleles A and a.',
		scene: {
			entities: {
				s: chromosome(120, 200, 'single', { label: 'unduplicated' }),
				d: chromosome(300, 200, 'duplicated', {
					genes: [{ at: 0.15, text: 'A' }],
					label: 'duplicated'
				}),
				p: chromosome(600, 200, 'duplicatedPair', {
					labels: ['pair'],
					genes: [{ at: 0.15, text: 'A' }],
					genes2: ['a']
				})
			}
		}
	},
	{
		name: 'cellDivision (mitosis)',
		note: 'Mitosis at metaphase, labelled. Tween `t` from 0 (interphase) to 5 (cytokinesis) to animate the whole division.',
		scene: { entities: { c: cellDivision(400, 230, 'metaphase', { labels: true }) } }
	},
	{
		name: 'cellDivision (stages)',
		note: 'Anaphase and cytokinesis of mitosis; metaphase I of meiosis with crossing over (pairs line up on the equator).',
		scene: {
			entities: {
				a: cellDivision(140, 225, 'anaphase', { s: 0.6 }),
				m: cellDivision(400, 225, 'metaphase', { process: 'meiosis1', crossover: true, s: 0.6 }),
				c: cellDivision(660, 225, 'cytokinesis', { s: 0.6 })
			}
		}
	},
	{
		name: 'dna',
		note: 'Flat ladder with base letters (A–T, G–C) and a helix. `unzip` 0 → 1 opens it; `mode: "replication"` + `build` adds new strands.',
		scene: {
			entities: {
				l: dna(400, 110, 'ATGCCGTAATGC', { labels: true, s: 0.85 }),
				h: dna(400, 330, 'ATGCCGTAATGC', { form: 'helix' })
			}
		}
	},
	{
		name: 'dna (replication, transcription)',
		note: 'Unzipped DNA building two new strands (replication), and mRNA built on the template strand (transcription, U for T).',
		scene: {
			entities: {
				r: dna(400, 115, 'ATGCCGTAATGC', {
					unzip: 0.6,
					mode: 'replication',
					build: 0.6,
					s: 0.7
				}),
				t: dna(400, 330, 'ATGCCGTAATGC', {
					unzip: 1,
					mode: 'transcription',
					build: 1,
					triplets: true,
					s: 0.7
				})
			}
		}
	},
	{
		name: 'mrna',
		note: "mRNA codons read by a ribosome (`ribosome` tweens codon by codon); the chain of amino acids grows. `aminoAcids` writes each codon's amino acid.",
		scene: {
			entities: {
				m: mrna(400, 290, 'AUGGCUAAAGGCUAA', { ribosome: 3, labels: true, aminoAcids: true })
			}
		}
	},
	{
		name: 'punnett',
		note: 'Monohybrid Aa × Aa with aa shaded and the 3 : 1 ratio; dihybrid AaBb × AaBb (9 : 3 : 3 : 1). `fill` tweens to fill the grid cell by cell.',
		scene: {
			entities: {
				a: punnett(200, 235, ['Aa', 'Aa'], {
					shade: ['aa'],
					ratio: true,
					titles: ['mother Aa', 'father Aa']
				}),
				b: punnett(580, 235, ['AaBb', 'AaBb'], { shade: ['ab'], ratio: true })
			}
		}
	}
];
