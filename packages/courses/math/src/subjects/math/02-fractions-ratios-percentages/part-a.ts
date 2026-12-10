import type { LessonInput } from '../../../schema';
import fractionsAsParts from './01-fractions-as-parts';
import fractionOfAQuantity from './02-fraction-of-a-quantity';
import equivalentFractions from './03-equivalent-fractions';
import comparingFractions from './04-comparing-fractions';
import mixedNumbers from './05-mixed-numbers';
import addingSubtractingFractions from './06-adding-subtracting-fractions';
import multiplyingFractions from './07-multiplying-fractions';
import dividingFractions from './08-dividing-fractions';
import decimalsAndPlaceValue from './09-decimals-and-place-value';
import decimalOperations from './10-decimal-operations';

/*
 * Lessons coded by one contributor. module.ts merges the parts and sorts
 * them into course-map order, so parts can be filled independently.
 */
export const lessons: LessonInput[] = [
	fractionsAsParts,
	fractionOfAQuantity,
	equivalentFractions,
	comparingFractions,
	mixedNumbers,
	addingSubtractingFractions,
	multiplyingFractions,
	dividingFractions,
	decimalsAndPlaceValue,
	decimalOperations
];
