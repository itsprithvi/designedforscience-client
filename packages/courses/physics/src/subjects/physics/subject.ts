import type { SubjectInput } from '../../schema';
import hookBeginner from './hooks/hook-beginner';
import hookIntermediate from './hooks/hook-intermediate';
import hookAdvanced from './hooks/hook-advanced';
import measurement from './00-measurement/module';
import motion from './01-motion/module';
import forces from './02-forces/module';
import energy from './03-energy/module';
import heatAndMatter from './04-heat-and-matter/module';
import wavesSoundLight from './05-waves-sound-light/module';
import electricityAndMagnetism from './06-electricity-and-magnetism/module';
import vectorsAnd2DMotion from './07-vectors-and-2d-motion/module';
import rotationAndGravitation from './08-rotation-and-gravitation/module';
import propertiesOfMatter from './09-properties-of-matter/module';
import thermodynamics from './10-thermodynamics/module';
import oscillationsAndWaves from './11-oscillations-and-waves/module';
import electrostaticsAndCircuits from './12-electrostatics-and-circuits/module';
import magnetismAndInduction from './13-magnetism-and-induction/module';
import optics from './14-optics/module';
import quantum from './15-quantum/module';
import nuclearAndParticles from './16-nuclear-and-particles/module';
import electronics from './17-electronics/module';
import relativityAndCosmos from './18-relativity-and-cosmos/module';

/** Modules appear in the order listed here. Course map: curriculum/README.md */
const physics: SubjectInput = {
	id: 'physics',
	title: 'Physics',
	summary: 'How the world moves, heats, shines and sparks, built up from first principles.',
	// Three layers; each module.ts says which one it belongs to. Map: curriculum/hooks/README.md
	layers: [
		{
			id: 'beginner',
			title: 'Beginner',
			summary:
				'Measuring, motion, forces, energy, heat, waves and circuits: the physics of everyday things.',
			hook: hookBeginner
		},
		{
			id: 'intermediate',
			title: 'Intermediate',
			summary:
				'Vectors, orbits, fluids, heat engines, waves, fields and light: the tools of Classes 11–12 and A Level.',
			hook: hookIntermediate
		},
		{
			id: 'advanced',
			title: 'Advanced',
			summary:
				'Quantum physics, the nucleus, electronics and relativity: how the world works at its smallest and fastest.',
			hook: hookAdvanced
		}
	],
	// Modules with no coded lessons yet stay hidden until their first lesson lands.
	modules: [
		measurement,
		motion,
		forces,
		energy,
		heatAndMatter,
		wavesSoundLight,
		electricityAndMagnetism,
		vectorsAnd2DMotion,
		rotationAndGravitation,
		propertiesOfMatter,
		thermodynamics,
		oscillationsAndWaves,
		electrostaticsAndCircuits,
		magnetismAndInduction,
		optics,
		quantum,
		nuclearAndParticles,
		electronics,
		relativityAndCosmos
	].filter((m) => m.lessons.length > 0)
};

export default physics;
