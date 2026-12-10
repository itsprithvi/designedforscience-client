import type { LessonInput } from '../../../schema';
import whatIsANumber from './01-what-is-a-number';
import comparingNumbers from './02-comparing-numbers';
import additionAsCombining from './03-addition-as-combining';
import subtractionAsTakingAway from './04-subtraction-as-taking-away';
import theEqualsSign from './05-the-equals-sign';
import divisionAsSharing from './07-division-as-sharing';
import propertiesOfOperations from './08-properties-of-operations';
import evenAndOdd from './09-even-and-odd';

/*
 * Lessons coded by one contributor. module.ts merges the parts and sorts
 * them into course-map order, so parts can be filled independently.
 */
export const lessons: LessonInput[] = [
	whatIsANumber,
	comparingNumbers,
	additionAsCombining,
	subtractionAsTakingAway,
	theEqualsSign,
	divisionAsSharing,
	propertiesOfOperations,
	evenAndOdd
];
