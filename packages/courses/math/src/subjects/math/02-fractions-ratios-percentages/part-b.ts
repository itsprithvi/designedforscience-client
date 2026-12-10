import type { LessonInput } from '../../../schema';
import fractionsDecimalsPercentages from './11-fractions-decimals-percentages';
import significantFiguresAndBounds from './12-significant-figures-and-bounds';
import percentages from './13-percentages';
import percentageChange from './14-percentage-change';
import ratios from './15-ratios';
import proportionAndUnitaryMethod from './16-proportion-and-unitary-method';
import ratesAndSpeed from './17-rates-and-speed';
import directAndInverseVariation from './18-direct-and-inverse-variation';
import simpleAndCompoundInterest from './19-simple-and-compound-interest';

/*
 * Lessons coded by one contributor. module.ts merges the parts and sorts
 * them into course-map order, so parts can be filled independently.
 */
export const lessons: LessonInput[] = [
	fractionsDecimalsPercentages,
	significantFiguresAndBounds,
	percentages,
	percentageChange,
	ratios,
	proportionAndUnitaryMethod,
	ratesAndSpeed,
	directAndInverseVariation,
	simpleAndCompoundInterest
];
