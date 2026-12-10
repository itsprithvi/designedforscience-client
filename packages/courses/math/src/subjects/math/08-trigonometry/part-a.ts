import type { LessonInput } from '../../../schema';
import trigRatios from './01-trig-ratios';
import specialAngles from './02-special-angles';
import heightsAndDistances from './03-heights-and-distances';
import bearings from './04-bearings';
import radians from './05-radians';

/*
 * Lessons coded by one contributor. module.ts merges the parts and sorts
 * them into course-map order, so parts can be filled independently.
 */
export const lessons: LessonInput[] = [
	trigRatios,
	specialAngles,
	heightsAndDistances,
	bearings,
	radians
];
