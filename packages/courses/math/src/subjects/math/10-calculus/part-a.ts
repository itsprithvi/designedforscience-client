import type { LessonInput } from '../../../schema';
import limitsAndContinuity from './01-limits-and-continuity';
import derivativeAsSlope from './02-derivative-as-slope';
import powerRule from './03-power-rule';
import productQuotientChainRules from './04-product-quotient-chain-rules';

/*
 * Lessons coded by one contributor. module.ts merges the parts and sorts
 * them into course-map order, so parts can be filled independently.
 */
export const lessons: LessonInput[] = [
	limitsAndContinuity,
	derivativeAsSlope,
	powerRule,
	productQuotientChainRules
];
