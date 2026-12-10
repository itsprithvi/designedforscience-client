import type { LessonInput, ModuleInput } from '../../../schema';
import { inMapOrder } from '../order';
import lineSpectra from './01-line-spectra';
import bohrModel from './02-bohr-model';
import waveParticleElectron from './03-wave-particle-electron';
import orbitals from './04-orbitals';
import quantumNumbers from './05-quantum-numbers';
import electronConfiguration from './06-electron-configuration';
import ionisationEnergy from './07-ionisation-energy';
import atomicRadius from './08-atomic-radius';
import electronegativity from './09-electronegativity';
import period3Trends from './10-period-3-trends';

/** Coded lessons in this module; import each one here. */
const coded: LessonInput[] = [
	lineSpectra,
	bohrModel,
	waveParticleElectron,
	orbitals,
	quantumNumbers,
	electronConfiguration,
	ionisationEnergy,
	atomicRadius,
	electronegativity,
	period3Trends
];

/** Storyboards: curriculum/08-atomic-structure/ */
const atomicStructure: ModuleInput = {
	id: 'atomic-structure',
	num: '08',
	title: 'Atomic Structure & Periodicity',
	color: 'green',
	layer: 'intermediate',
	lessons: inMapOrder(coded, [
		'line-spectra',
		'bohr-model',
		'wave-particle-electron',
		'orbitals',
		'quantum-numbers',
		'electron-configuration',
		'ionisation-energy',
		'atomic-radius',
		'electronegativity',
		'period-3-trends'
	])
};

export default atomicStructure;
