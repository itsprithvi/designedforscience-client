import type { LessonInput, ModuleInput } from '../../../schema';
import { inMapOrder } from '../order';
import isItAlive from './01-is-it-alive';
import namingLivingThings from './02-naming-living-things';
import sortingLife from './03-sorting-life';
import fiveKingdoms from './04-five-kingdoms';
import bacteriaEverywhere from './05-bacteria-everywhere';
import virusesOnTheEdge from './06-viruses-on-the-edge';

/** Coded lessons in this module; import each one here. */
const coded: LessonInput[] = [
	isItAlive,
	namingLivingThings,
	sortingLife,
	fiveKingdoms,
	bacteriaEverywhere,
	virusesOnTheEdge
];

/** Course map: curriculum/botany/README.md, module 00. */
const livingWorld: ModuleInput = {
	id: 'living-world',
	num: '00',
	title: 'The Living World',
	color: 'sand',
	layer: 'beginner',
	lessons: inMapOrder(coded, [
		'is-it-alive',
		'naming-living-things',
		'sorting-life',
		'five-kingdoms',
		'bacteria-everywhere',
		'viruses-on-the-edge'
	])
};

export default livingWorld;
