import type { LessonInput, ModuleInput } from '../../../schema';
import { inMapOrder } from '../order';
import cropDomestication from './01-crop-domestication';
import greenRevolution from './02-green-revolution';
import medicinesFromPlants from './03-medicines-from-plants';
import successionAndProductivity from './04-succession-and-productivity';
import plantsAndClimate from './05-plants-and-climate';
import testingAPlantHypothesis from './06-testing-a-plant-hypothesis';

/** Coded lessons in this module; import each one here. */
const coded: LessonInput[] = [
	cropDomestication,
	greenRevolution,
	medicinesFromPlants,
	successionAndProductivity,
	plantsAndClimate,
	testingAPlantHypothesis
];

/** Course map: curriculum/botany/README.md, module 13. */
const plantsPeoplePlanet: ModuleInput = {
	id: 'plants-people-planet',
	num: '13',
	title: 'Plants, People & the Planet',
	color: 'pink',
	layer: 'advanced',
	lessons: inMapOrder(coded, [
		'crop-domestication',
		'green-revolution',
		'medicines-from-plants',
		'succession-and-productivity',
		'plants-and-climate',
		'testing-a-plant-hypothesis'
	])
};

export default plantsPeoplePlanet;
