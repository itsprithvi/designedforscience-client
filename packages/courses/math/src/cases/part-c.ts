import type { CaseStudyInput } from '../schema';
import bmi from './bmi';
import checkDigits from './check-digits';
import medicineHalfLife from './medicine-half-life';
import screenSize from './screen-size';
import secretMessages from './secret-messages';
import shortestRoute from './shortest-route';

/* Case studies coded by one contributor; index.ts merges the parts. */
export const cases: CaseStudyInput[] = [
	screenSize,
	checkDigits,
	shortestRoute,
	secretMessages,
	bmi,
	medicineHalfLife
];
