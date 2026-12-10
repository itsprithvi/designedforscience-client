import type { LessonInput, ModuleInput } from '../../../schema';
import { inMapOrder } from '../order';
import whatMakesAPlant from './01-what-makes-a-plant';
import algae from './02-algae';
import mosses from './03-mosses';
import ferns from './04-ferns';
import gymnosperms from './05-gymnosperms';
import floweringPlants from './06-flowering-plants';
import fungiAndLichens from './07-fungi-and-lichens';

/** Coded lessons in this module; import each one here. */
const coded: LessonInput[] = [
	whatMakesAPlant,
	algae,
	mosses,
	ferns,
	gymnosperms,
	floweringPlants,
	fungiAndLichens
];

/** Course map: curriculum/botany/README.md, module 02. */
const plantKingdom: ModuleInput = {
	id: 'plant-kingdom',
	num: '02',
	title: 'The Plant Kingdom',
	color: 'violet',
	layer: 'beginner',
	lessons: inMapOrder(coded, [
		'what-makes-a-plant',
		'algae',
		'mosses',
		'ferns',
		'gymnosperms',
		'flowering-plants',
		'fungi-and-lichens'
	])
};

export default plantKingdom;
