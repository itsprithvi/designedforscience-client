import type { LessonInput } from '../../../schema';
import maximaAndMinima from './05-maxima-and-minima';
import integralsAndRiemannSums from './06-integrals-and-riemann-sums';
import fundamentalTheorem from './07-fundamental-theorem-of-calculus';
import slopeFields from './08-slope-fields';

/*
 * Lessons coded by one contributor. module.ts merges the parts and sorts
 * them into course-map order, so parts can be filled independently.
 */
export const lessons: LessonInput[] = [
	maximaAndMinima,
	integralsAndRiemannSums,
	fundamentalTheorem,
	slopeFields
];
