import type { LessonInput, ModuleInput } from '../../../schema';
import { inMapOrder } from '../order';
import whatIsEnergy from './01-what-is-energy';
import work from './02-work';
import kineticEnergy from './03-kinetic-energy';
import potentialEnergy from './04-potential-energy';
import conservationOfEnergy from './05-conservation-of-energy';
import power from './06-power';
import efficiency from './07-efficiency';
import simpleMachines from './08-simple-machines';
import energyResources from './09-energy-resources';

/** Coded lessons in this module; import each one here. */
const coded: LessonInput[] = [
	whatIsEnergy,
	work,
	kineticEnergy,
	potentialEnergy,
	conservationOfEnergy,
	power,
	efficiency,
	simpleMachines,
	energyResources
];

/** Storyboards: curriculum/03-energy/ */
const energy: ModuleInput = {
	id: 'energy',
	num: '03',
	title: 'Energy, Work & Power',
	color: 'orange',
	layer: 'beginner',
	lessons: inMapOrder(coded, [
		'what-is-energy',
		'work',
		'kinetic-energy',
		'potential-energy',
		'conservation-of-energy',
		'power',
		'efficiency',
		'simple-machines',
		'energy-resources'
	])
};

export default energy;
