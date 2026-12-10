import { animal, lifeCycle, microbe, neuron, skeletonJoint, synapse } from '@dfs/kit-bio-2d';
import type { BioItem } from './bio-gallery';

/** bio-2d gallery entries for nerves, joints, microbes, animals and life cycles. */
export const bioOrganismsGallery: BioItem[] = [
	{
		name: 'neuron',
		note: 'Motor neuron with labels, an impulse part-way along (tween `impulse` 0 → 1) and the direction arrow.',
		scene: {
			entities: { n: neuron(400, 215, 'motor', { labels: true, impulse: 0.55, arrow: true }) }
		}
	},
	{
		name: 'neuron (sensory, relay)',
		note: 'Sensory neuron (cell body on a side branch) and a relay neuron (short, unmyelinated), scaled down.',
		scene: {
			entities: {
				s: neuron(400, 120, 'sensory', { s: 0.8, label: 'sensory neuron' }),
				r: neuron(400, 330, 'relay', { s: 0.8, label: 'relay neuron' })
			}
		}
	},
	{
		name: 'synapse',
		note: 'A vesicle has fused and neurotransmitter is crossing the gap (`release` 0.6; tween 0 → 1).',
		scene: { entities: { s: synapse(400, 225, { labels: true, release: 0.6, arrow: true }) } }
	},
	{
		name: 'skeletonJoint (arm)',
		note: 'Biceps and triceps as an antagonistic pair: straight arm (triceps short and fat) and bent arm (biceps short and fat). Tween `angle`.',
		scene: {
			entities: {
				a: skeletonJoint(220, 205, 'hinge', { angle: 10, s: 0.8, label: 'straight' }),
				b: skeletonJoint(560, 240, 'hinge', { angle: 120, s: 0.95, arrows: true, label: 'bent' })
			}
		}
	},
	{
		name: 'skeletonJoint (joint)',
		note: 'Section of a synovial hinge joint (elbow) with labels; `kind: ballSocket` draws the hip.',
		scene: { entities: { j: skeletonJoint(400, 230, 'hinge', { view: 'joint', labels: true }) } }
	},
	{
		name: 'skeletonJoint (ball and socket)',
		note: 'Hip joint: pelvis socket, femur head, cartilage, synovial fluid and membrane, ligaments. `angle` swings the femur ±45°.',
		scene: {
			entities: {
				j: skeletonJoint(400, 230, 'ballSocket', {
					view: 'joint',
					labels: true,
					angle: 15,
					arrows: true
				})
			}
		}
	},
	{
		name: 'microbe (bacteria, virus)',
		note: 'Rod-shaped bacterium with labels; cocci, spirillum and an enveloped virus (scaled).',
		scene: {
			entities: {
				b: microbe(400, 115, 'bacillus', { labels: true, s: 0.85 }),
				c: microbe(130, 340, 'coccus', { s: 0.55, label: 'cocci' }),
				sp: microbe(400, 340, 'spirillum', { s: 0.55, label: 'spirillum' }),
				v: microbe(670, 330, 'virus', { s: 0.6, label: 'virus' })
			}
		}
	},
	{
		name: 'microbe (fungi, protists)',
		note: 'Bread mould (hyphae, sporangia, spores), budding yeast, amoeba and paramecium. Tween `phase` to beat cilia and stream pseudopodia.',
		scene: {
			entities: {
				f: microbe(200, 110, 'fungus', { s: 0.6, label: 'mould' }),
				y: microbe(600, 110, 'yeast', { s: 0.7, label: 'yeast' }),
				a: microbe(200, 320, 'amoeba', { s: 0.65, label: 'amoeba' }),
				p: microbe(600, 320, 'paramecium', { s: 0.75, label: 'paramecium' })
			}
		}
	},
	{
		name: 'microbe (paramecium, labelled)',
		note: 'Paramecium with labels.',
		scene: { entities: { p: microbe(400, 225, 'paramecium', { labels: true }) } }
	},
	{
		name: 'animal',
		note: 'Silhouettes for keys and food webs (s 0.55): invertebrates on top, vertebrates below. `facing: left` mirrors.',
		scene: {
			entities: Object.fromEntries(
				(
					[
						'earthworm',
						'insect',
						'spider',
						'butterfly',
						'crab',
						'snail',
						'jellyfish',
						'starfish',
						'fish',
						'whale',
						'frog',
						'snake',
						'bird',
						'bat',
						'cat',
						'tiger',
						'lion',
						'rabbit',
						'cow',
						'human'
					] as const
				).map((k, i) => [
					k,
					animal(80 + (i % 5) * 160, 62 + Math.floor(i / 5) * 108, k, { s: 0.5, label: k })
				])
			)
		}
	},
	{
		name: 'animal (labelled)',
		note: 'Insect (3 body parts, 6 legs) and spider (2 body parts, 8 legs) with labels for classification.',
		scene: {
			entities: {
				i: animal(220, 225, 'insect', { labels: true, s: 0.8 }),
				s: animal(560, 225, 'spider', { labels: true, s: 0.8 })
			}
		}
	},
	{
		name: 'lifeCycle',
		note: 'Complete metamorphosis with a centre title and the active stage (tween `active` to step round). `layout: row` for a straight sequence.',
		scene: {
			entities: {
				c: lifeCycle(400, 225, ['egg', 'caterpillar (larva)', 'chrysalis (pupa)', 'adult'], {
					title: 'butterfly',
					active: 1
				})
			}
		}
	}
];
