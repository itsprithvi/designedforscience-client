import type { LessonInput } from '../../../schema';
import placeValue from './01-place-value';
import columnAddition from './02-column-addition-and-subtraction';
import numberLine from './03-the-number-line';
import negativeNumbers from './04-negative-numbers';
import addSubIntegers from './05-adding-and-subtracting-integers';
import mulDivIntegers from './06-multiplying-and-dividing-integers';
import visualMultiplication from './07-visual-multiplication';
import visualDivision from './08-visual-division';

/*
 * Lessons coded by one contributor. module.ts merges the parts and sorts
 * them into course-map order, so parts can be filled independently.
 */
export const lessons: LessonInput[] = [
	placeValue,
	columnAddition,
	numberLine,
	negativeNumbers,
	addSubIntegers,
	mulDivIntegers,
	visualMultiplication,
	visualDivision
];
