import type { LessonInput, ModuleInput } from '../../../schema';
import { inMapOrder } from '../order';
import whatMakesAnAnimal from './01-what-makes-an-animal';
import sortingAnimals from './02-sorting-animals';
import bodyPlansAndSymmetry from './03-body-plans-and-symmetry';
import animalsWithoutBackbones from './04-animals-without-backbones';
import insectsAndTheirCousins from './05-insects-and-their-cousins';
import animalsWithBackbones from './06-animals-with-backbones';
import adaptations from './07-adaptations';

/** Coded lessons in this module; import each one here. */
const coded: LessonInput[] = [
	whatMakesAnAnimal,
	sortingAnimals,
	bodyPlansAndSymmetry,
	animalsWithoutBackbones,
	insectsAndTheirCousins,
	animalsWithBackbones,
	adaptations
];

/** Course map: curriculum/zoology/README.md, module 00. */
const animalKingdom: ModuleInput = {
	id: 'animal-kingdom',
	num: '00',
	title: 'The Animal Kingdom',
	color: 'sand',
	layer: 'beginner',
	lessons: inMapOrder(coded, [
		'what-makes-an-animal',
		'sorting-animals',
		'body-plans-and-symmetry',
		'animals-without-backbones',
		'insects-and-their-cousins',
		'animals-with-backbones',
		'adaptations'
	])
};

export default animalKingdom;
