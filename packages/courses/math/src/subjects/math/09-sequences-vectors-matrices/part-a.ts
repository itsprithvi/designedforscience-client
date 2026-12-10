import type { LessonInput } from '../../../schema';
import sequencesAndPatterns from './01-sequences-and-patterns';
import arithmeticProgressions from './02-arithmetic-progressions';
import geometricProgressions from './03-geometric-progressions';
import infiniteGeometricSeries from './04-infinite-geometric-series';
import countingPrinciple from './05-counting-principle';
import permutations from './06-permutations';

/*
 * Lessons coded by one contributor. module.ts merges the parts and sorts
 * them into course-map order, so parts can be filled independently.
 */
export const lessons: LessonInput[] = [
	sequencesAndPatterns,
	arithmeticProgressions,
	geometricProgressions,
	infiniteGeometricSeries,
	countingPrinciple,
	permutations
];
