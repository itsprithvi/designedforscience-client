import type { LessonInput, ModuleInput } from '../../../schema';
import { inMapOrder } from '../order';
import rootsStemsLeaves from './01-roots-stems-leaves';
import photosynthesisBasics from './02-photosynthesis-basics';
import testingForStarch from './03-testing-for-starch';
import leavesAndStomata from './04-leaves-and-stomata';
import transpiration from './05-transpiration';
import waterAndMinerals from './06-water-and-minerals';
import plantRespiration from './07-plant-respiration';
import otherWaysToFeed from './08-other-ways-to-feed';

/** Coded lessons in this module; import each one here. */
const coded: LessonInput[] = [
	rootsStemsLeaves,
	photosynthesisBasics,
	testingForStarch,
	leavesAndStomata,
	transpiration,
	waterAndMinerals,
	plantRespiration,
	otherWaysToFeed
];

/** Course map: curriculum/botany/README.md, module 03. */
const howPlantsLive: ModuleInput = {
	id: 'how-plants-live',
	num: '03',
	title: 'How a Plant Lives',
	color: 'orange',
	layer: 'beginner',
	lessons: inMapOrder(coded, [
		'roots-stems-leaves',
		'photosynthesis-basics',
		'testing-for-starch',
		'leaves-and-stomata',
		'transpiration',
		'water-and-minerals',
		'plant-respiration',
		'other-ways-to-feed'
	])
};

export default howPlantsLive;
