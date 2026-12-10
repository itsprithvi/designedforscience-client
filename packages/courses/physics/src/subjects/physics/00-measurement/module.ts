import type { LessonInput, ModuleInput } from '../../../schema';
import { inMapOrder } from '../order';
import whatIsPhysics from './01-what-is-physics';
import siUnits from './02-si-units';
import measuringLength from './03-measuring-length';
import measuringTime from './04-measuring-time';
import massVolumeDensity from './05-mass-volume-density';
import powersOfTen from './06-powers-of-ten';
import errorsAndUncertainty from './07-errors-and-uncertainty';
import dimensionalAnalysis from './08-dimensional-analysis';
import graphsOfData from './09-graphs-of-data';

/** Coded lessons in this module; import each one here. */
const coded: LessonInput[] = [
	whatIsPhysics,
	siUnits,
	measuringLength,
	measuringTime,
	massVolumeDensity,
	powersOfTen,
	errorsAndUncertainty,
	dimensionalAnalysis,
	graphsOfData
];

/** Storyboards: curriculum/00-measurement/ */
const measurement: ModuleInput = {
	id: 'measurement',
	num: '00',
	title: 'Measuring the World',
	color: 'sand',
	layer: 'beginner',
	lessons: inMapOrder(coded, [
		'what-is-physics',
		'si-units',
		'measuring-length',
		'measuring-time',
		'mass-volume-density',
		'powers-of-ten',
		'errors-and-uncertainty',
		'dimensional-analysis',
		'graphs-of-data'
	])
};

export default measurement;
