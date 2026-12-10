import type { CaseStudyInput } from '../schema';
import leChateliersPrinciple from './le-chateliers-principle';
import catalystsSimplified from './catalysts-simplified';
import halfLife from './half-life';
import whyReactionsHappen from './why-reactions-happen';

/** Big ideas, batch C (in display order). */
export const ideas: CaseStudyInput[] = [
	leChateliersPrinciple,
	catalystsSimplified,
	halfLife,
	whyReactionsHappen
];
