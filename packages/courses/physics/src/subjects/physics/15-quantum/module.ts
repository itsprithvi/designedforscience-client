import type { LessonInput, ModuleInput } from '../../../schema';
import { inMapOrder } from '../order';
import photoelectricEffect from './01-photoelectric-effect';
import photons from './02-photons';
import matterWaves from './03-matter-waves';
import electronDiffraction from './04-electron-diffraction';
import bohrModel from './05-bohr-model';
import energyLevelsAndLasers from './06-energy-levels-and-lasers';
import uncertaintyPrinciple from './07-uncertainty-principle';
import wavefunction from './08-wavefunction';
import particleInABox from './09-particle-in-a-box';
import quantumTunnelling from './10-quantum-tunnelling';
import spinAndThePeriodicTable from './11-spin-and-the-periodic-table';

/** Coded lessons in this module; import each one here. */
const coded: LessonInput[] = [
	photoelectricEffect,
	photons,
	matterWaves,
	electronDiffraction,
	bohrModel,
	energyLevelsAndLasers,
	uncertaintyPrinciple,
	wavefunction,
	particleInABox,
	quantumTunnelling,
	spinAndThePeriodicTable
];

/** Storyboards: curriculum/15-quantum/ */
const quantum: ModuleInput = {
	id: 'quantum',
	num: '15',
	title: 'Quantum Physics',
	color: 'green',
	layer: 'advanced',
	lessons: inMapOrder(coded, [
		'photoelectric-effect',
		'photons',
		'matter-waves',
		'electron-diffraction',
		'bohr-model',
		'energy-levels-and-lasers',
		'uncertainty-principle',
		'wavefunction',
		'particle-in-a-box',
		'quantum-tunnelling',
		'spin-and-the-periodic-table'
	])
};

export default quantum;
