import type { LessonInput, ModuleInput } from '../../../schema';
import { inMapOrder } from '../order';
import whatFoodIsFor from './01-what-food-is-for';
import vitaminsAndDeficiency from './02-vitamins-and-deficiency';
import teethAndMouth from './03-teeth-and-mouth';
import foodPipeAndStomach from './04-food-pipe-and-stomach';
import smallIntestine from './05-small-intestine';
import largeIntestineAndGutMicrobes from './06-large-intestine-and-gut-microbes';
import howAnimalsEat from './07-how-animals-eat';

/** Coded lessons in this module; import each one here. */
const coded: LessonInput[] = [
	whatFoodIsFor,
	vitaminsAndDeficiency,
	teethAndMouth,
	foodPipeAndStomach,
	smallIntestine,
	largeIntestineAndGutMicrobes,
	howAnimalsEat
];

/** Course map: curriculum/zoology/README.md, module 01. */
const foodAndDigestion: ModuleInput = {
	id: 'food-and-digestion',
	num: '01',
	title: 'Food & Digestion',
	color: 'green',
	layer: 'beginner',
	lessons: inMapOrder(coded, [
		'what-food-is-for',
		'vitamins-and-deficiency',
		'teeth-and-mouth',
		'food-pipe-and-stomach',
		'small-intestine',
		'large-intestine-and-gut-microbes',
		'how-animals-eat'
	])
};

export default foodAndDigestion;
