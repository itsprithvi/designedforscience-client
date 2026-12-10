import type { CaseStudyInput } from '../schema';
import newtonsFirstLaw from './newtons-first-law-simplified';
import newtonsThirdLaw from './newtons-third-law-simplified';
import heavyAndLightFall from './heavy-and-light-fall';
import energyIsNeverUsedUp from './energy-is-never-used-up';

/** Big ideas, batch B (in display order). */
export const ideas: CaseStudyInput[] = [
	newtonsFirstLaw,
	newtonsThirdLaw,
	heavyAndLightFall,
	energyIsNeverUsedUp
];
