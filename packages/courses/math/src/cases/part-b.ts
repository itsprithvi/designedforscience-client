import type { CaseStudyInput } from '../schema';
import bestValuePack from './best-value-pack';
import earthSizeEratosthenes from './earth-size-eratosthenes';
import howFarHorizon from './how-far-horizon';
import loanEmi from './loan-emi';
import ruleOf72 from './rule-of-72';
import stackedDiscounts from './stacked-discounts';

/* Case studies coded by one contributor; index.ts merges the parts. */
export const cases: CaseStudyInput[] = [
	earthSizeEratosthenes,
	howFarHorizon,
	loanEmi,
	stackedDiscounts,
	ruleOf72,
	bestValuePack
];
