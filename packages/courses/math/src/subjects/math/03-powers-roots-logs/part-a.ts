import type { LessonInput } from '../../../schema';
import exponents from './01-exponents';
import lawsOfExponents from './02-laws-of-exponents';
import squaresCubesRoots from './03-squares-cubes-and-roots';
import fractionalExponents from './04-fractional-exponents';
import scientificNotation from './05-scientific-notation';
import irrationalSurds from './06-irrational-numbers-and-surds';
import numberSystems from './07-number-systems';
import logarithms from './08-logarithms';
import lawsOfLogarithms from './09-laws-of-logarithms';

/*
 * Lessons coded by one contributor. module.ts merges the parts and sorts
 * them into course-map order, so parts can be filled independently.
 */
export const lessons: LessonInput[] = [
	exponents,
	lawsOfExponents,
	squaresCubesRoots,
	fractionalExponents,
	scientificNotation,
	irrationalSurds,
	numberSystems,
	logarithms,
	lawsOfLogarithms
];
