import type { LessonInput } from '../../../schema';
import orderOfOperations from './09-order-of-operations';
import divisibilityRules from './10-divisibility-rules';
import factorsAndMultiples from './11-factors-and-multiples';
import primeAndComposite from './12-prime-and-composite';
import primeFactorisation from './13-prime-factorisation';
import hcfAndLcm from './14-hcf-and-lcm';
import roundingAndEstimation from './15-rounding-and-estimation';

/*
 * Lessons coded by one contributor. module.ts merges the parts and sorts
 * them into course-map order, so parts can be filled independently.
 */
export const lessons: LessonInput[] = [
	orderOfOperations,
	divisibilityRules,
	factorsAndMultiples,
	primeAndComposite,
	primeFactorisation,
	hcfAndLcm,
	roundingAndEstimation
];
