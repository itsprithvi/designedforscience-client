import type { LessonInput, ModuleInput } from '../../../schema';
import { inMapOrder } from '../order';
import partsOfAFlower from './01-parts-of-a-flower';
import pollination from './02-pollination';
import fertilisationInFlowers from './03-fertilisation-in-flowers';
import seedsAndGermination from './04-seeds-and-germination';
import fruits from './05-fruits';
import seedDispersal from './06-seed-dispersal';
import vegetativePropagation from './07-vegetative-propagation';

/** Coded lessons in this module; import each one here. */
const coded: LessonInput[] = [
	partsOfAFlower,
	pollination,
	fertilisationInFlowers,
	seedsAndGermination,
	fruits,
	seedDispersal,
	vegetativePropagation
];

/** Course map: curriculum/botany/README.md, module 04. */
const flowersSeedsFruits: ModuleInput = {
	id: 'flowers-seeds-fruits',
	num: '04',
	title: 'Flowers, Seeds & Fruits',
	color: 'blue',
	layer: 'beginner',
	lessons: inMapOrder(coded, [
		'parts-of-a-flower',
		'pollination',
		'fertilisation-in-flowers',
		'seeds-and-germination',
		'fruits',
		'seed-dispersal',
		'vegetative-propagation'
	])
};

export default flowersSeedsFruits;
