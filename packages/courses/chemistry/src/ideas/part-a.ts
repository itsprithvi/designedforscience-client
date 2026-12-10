import type { CaseStudyInput } from '../schema';
import conservationOfMass from './conservation-of-mass-simplified';
import atomModel from './atom-model';
import periodicLaw from './periodic-law';
import doseMakesThePoison from './dose-makes-the-poison';

/** Big ideas, batch A (in display order). */
export const ideas: CaseStudyInput[] = [
	conservationOfMass,
	atomModel,
	periodicLaw,
	doseMakesThePoison
];
