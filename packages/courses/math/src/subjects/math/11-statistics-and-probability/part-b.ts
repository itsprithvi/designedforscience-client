import type { LessonInput } from '../../../schema';
import probabilityBasics from './07-probability-basics';
import setsAndVennDiagrams from './08-sets-and-venn-diagrams';
import probabilityTrees from './09-probability-trees';
import conditionalProbabilityAndBayes from './10-conditional-probability-and-bayes';
import binomialDistribution from './11-binomial-distribution';
import normalDistribution from './12-normal-distribution';

/*
 * Lessons coded by one contributor. module.ts merges the parts and sorts
 * them into course-map order, so parts can be filled independently.
 */
export const lessons: LessonInput[] = [
	probabilityBasics,
	setsAndVennDiagrams,
	probabilityTrees,
	conditionalProbabilityAndBayes,
	binomialDistribution,
	normalDistribution
];
