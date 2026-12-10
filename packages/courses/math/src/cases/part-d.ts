import type { CaseStudyInput } from '../schema';
import outbreakRNumber from './outbreak-r-number';
import thunderDistance from './thunder-distance';
import pizzaSize from './pizza-size';
import rampSlope from './ramp-slope';
import earthquakeScale from './earthquake-scale';
import opinionPolls from './opinion-polls';

/* Case studies coded by one contributor; index.ts merges the parts. */
export const cases: CaseStudyInput[] = [
	outbreakRNumber,
	thunderDistance,
	pizzaSize,
	rampSlope,
	earthquakeScale,
	opinionPolls
];
