import type { LessonInput, ModuleInput } from '../../../schema';
import { inMapOrder } from '../order';
import theNucleus from './01-the-nucleus';
import isotopes from './02-isotopes';
import radioactivity from './03-radioactivity';
import halfLife from './04-half-life';
import massEnergy from './05-mass-energy';
import fissionAndFusion from './06-fission-and-fusion';
import radiationUsesAndSafety from './07-radiation-uses-and-safety';
import theStandardModel from './08-the-standard-model';
import particleAccelerators from './09-particle-accelerators';

/** Coded lessons in this module; import each one here. */
const coded: LessonInput[] = [
	theNucleus,
	isotopes,
	radioactivity,
	halfLife,
	massEnergy,
	fissionAndFusion,
	radiationUsesAndSafety,
	theStandardModel,
	particleAccelerators
];

/** Storyboards: curriculum/16-nuclear-and-particles/ */
const nuclearAndParticles: ModuleInput = {
	id: 'nuclear-and-particles',
	num: '16',
	title: 'Nuclear & Particle Physics',
	color: 'violet',
	layer: 'advanced',
	lessons: inMapOrder(coded, [
		'the-nucleus',
		'isotopes',
		'radioactivity',
		'half-life',
		'mass-energy',
		'fission-and-fusion',
		'radiation-uses-and-safety',
		'the-standard-model',
		'particle-accelerators'
	])
};

export default nuclearAndParticles;
