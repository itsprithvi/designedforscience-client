import type { LessonInput, ModuleInput } from '../../../schema';
import { inMapOrder } from '../order';
import foodChainsAndWebs from './01-food-chains-and-webs';
import energyPyramid from './02-energy-pyramid';
import decomposersAndSoil from './03-decomposers-and-soil';
import carbonCycle from './04-carbon-cycle';
import nitrogenCycle from './05-nitrogen-cycle';
import forestsAndBiodiversity from './06-forests-and-biodiversity';

/** Coded lessons in this module; import each one here. */
const coded: LessonInput[] = [
	foodChainsAndWebs,
	energyPyramid,
	decomposersAndSoil,
	carbonCycle,
	nitrogenCycle,
	forestsAndBiodiversity
];

/** Course map: curriculum/botany/README.md, module 05. */
const plantsInEcosystems: ModuleInput = {
	id: 'plants-in-ecosystems',
	num: '05',
	title: 'Plants in Ecosystems',
	color: 'teal',
	layer: 'beginner',
	lessons: inMapOrder(coded, [
		'food-chains-and-webs',
		'energy-pyramid',
		'decomposers-and-soil',
		'carbon-cycle',
		'nitrogen-cycle',
		'forests-and-biodiversity'
	])
};

export default plantsInEcosystems;
