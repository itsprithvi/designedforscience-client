import type { LessonInput } from '../../../schema';
import combinations from './07-combinations';
import binomialTheorem from './08-binomial-theorem';
import complexNumbers from './09-complex-numbers';
import complexMultiplication from './10-complex-multiplication';
import vectors from './11-vectors';
import dotProduct from './12-dot-product';

/*
 * Lessons coded by one contributor. module.ts merges the parts and sorts
 * them into course-map order, so parts can be filled independently.
 */
export const lessons: LessonInput[] = [
	combinations,
	binomialTheorem,
	complexNumbers,
	complexMultiplication,
	vectors,
	dotProduct
];
