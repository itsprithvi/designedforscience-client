import type { LessonInput, ModuleInput } from '../../../schema';
import { inMapOrder } from '../order';
import animalBehaviour from './01-animal-behaviour';
import animalCommunication from './02-animal-communication';
import migrationAndNavigation from './03-migration-and-navigation';
import populations from './04-populations';
import speciesInteractions from './05-species-interactions';
import animalsAndEcosystems from './06-animals-and-ecosystems';
import biodiversityLoss from './07-biodiversity-loss';
import conservationInIndia from './08-conservation-in-india';

/** Coded lessons in this module; import each one here. */
const coded: LessonInput[] = [
	animalBehaviour,
	animalCommunication,
	migrationAndNavigation,
	populations,
	speciesInteractions,
	animalsAndEcosystems,
	biodiversityLoss,
	conservationInIndia
];

/** Course map: curriculum/zoology/README.md, module 12. */
const behaviourAndConservation: ModuleInput = {
	id: 'behaviour-and-conservation',
	num: '12',
	title: 'Animals in the Wild: Behaviour, Populations, Conservation',
	color: 'teal',
	layer: 'advanced',
	lessons: inMapOrder(coded, [
		'animal-behaviour',
		'animal-communication',
		'migration-and-navigation',
		'populations',
		'species-interactions',
		'animals-and-ecosystems',
		'biodiversity-loss',
		'conservation-in-india'
	])
};

export default behaviourAndConservation;
